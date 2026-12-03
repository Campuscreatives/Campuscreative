/**
 * Logo asset inspector and optimiser.
 * ================================
 *
 *   node scripts/logo-assets.mjs inspect    → report on every file in public/logo
 *   node scripts/logo-assets.mjs prepare    → generate web-ready derivatives
 *
 * The ORIGINAL files are never modified. All derivatives are written to
 * public/logo/derived/.
 *
 * Uses sharp, which is already installed as a devDependency.
 */

import { readdirSync, readFileSync, mkdirSync, writeFileSync, statSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const LOGO_DIR = resolve(__dirname, '../public/logo')
const OUT_DIR = resolve(LOGO_DIR, 'derived')

let sharp
try {
  ;({ default: sharp } = await import('sharp'))
} catch {
  console.error('✖ sharp is not installed. Run `npm install` first.')
  process.exit(1)
}

const mode = process.argv[2] ?? 'inspect'

/* --------------------------------------------------------------------------- */
/* Shared helpers                                                               */
/* --------------------------------------------------------------------------- */

function listLogos() {
  try {
    return readdirSync(LOGO_DIR)
      .filter((name) => !name.startsWith('.'))
      .filter((name) => extname(name).toLowerCase() === '.png')
      .map((name) => {
        const file = join(LOGO_DIR, name)
        const stat = statSync(file)
        return { name, file, bytes: stat.size }
      })
  } catch {
    console.error(`✖ Could not read ${LOGO_DIR}`)
    process.exit(1)
  }
}

const COLOUR_TYPES = {
  0: 'Greyscale',
  2: 'Truecolour RGB (no alpha)',
  3: 'Indexed / palette',
  4: 'Greyscale + alpha',
  6: 'Truecolour + alpha',
}

function describe(name) {
  return name.replace(/\.png$/i, '')
}

/** Human-readable file size. */
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  return `${(bytes / 1024).toFixed(1)} KB`
}

/**
 * Reads the PNG header directly for exact dimensions and colour type.
 * Works on the raw buffer, so it is accurate regardless of what sharp reports.
 */
function readPngHeader(buffer) {
  // 8-byte signature, then the IHDR chunk: width at byte 16, height at 20,
  // bit depth at 24, colour type at 25.
  const isPng = buffer.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  if (!isPng) return null

  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
    depth: buffer[24],
    colourType: buffer[25],
    interlaced: buffer[28] === 1,
  }
}

/**
 * Finds the most common colour in the four corners. Used to detect and remove
 * a flat background (the cream in the retro assets).
 */
async function cornerColours(file) {
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info
  const corners = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1],
  ]

  const counts = new Map()

  for (const [x, y] of corners) {
    const offset = (y * width + x) * channels
    const key = `${data[offset]},${data[offset + 1]},${data[offset + 2]},${data[offset + 3]}`
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }

  const [top] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]
  const [r, g, b, a] = top.split(',').map(Number)
  return { r, g, b, a, channels, width, height }
}

/**
 * Removes a flat background colour, turning it transparent.
 * Pixels within `tolerance` of the colour are cleared; a short ramp between
 * `tolerance` and `tolerance * 2` fades out the anti-aliased edge.
 */
async function removeBackground(file, { r, g, b }, tolerance = 42) {
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info

  for (let i = 0; i < width * height; i += 1) {
    const offset = i * channels
    const dr = data[offset] - r
    const dg = data[offset + 1] - g
    const db = data[offset + 2] - b
    const distance = Math.sqrt(dr * dr + dg * dg + db * db)

    if (distance <= tolerance) {
      data[offset + 3] = 0
    } else if (distance <= tolerance * 2) {
      // Feather the edge so the result does not look chewed.
      const fade = 1 - (distance - tolerance) / tolerance
      data[offset + 3] = Math.round(data[offset + 3] * fade)
    }
  }

  return sharp(data, { raw: { width, height, channels } }).png({ compressionLevel: 9 })
}

/* --------------------------------------------------------------------------- */
/* inspect                                                                       */
/* --------------------------------------------------------------------------- */

async function inspect() {
  const logos = listLogos()

  if (!logos.length) {
    console.log('No PNG files found in public/logo')
    return
  }

  console.log(`\nLogo assets in public/logo — ${logos.length} file(s)\n${'─'.repeat(72)}`)

  for (const logo of logos) {
    const buffer = readFileSync(logo.file)
    const header = readPngHeader(buffer)
    const corner = await cornerColours(logo.file)

    console.log(`\n  ${logo.name}`)
    console.log(`    size          ${formatBytes(logo.bytes)}`)

    if (header) {
      console.log(
        `    dimensions    ${header.width} × ${header.height}  (${(
          (header.width / header.height
        ).toFixed(3)
          .replace(/0+$/, '')
          .replace(/\.$/, ''))}:1)`,
      )
      console.log(`    colour type   ${header.colourType} — ${COLOUR_TYPES[header.colourType]}`)
      console.log(
        `    alpha channel ${header.colourType === 6 || header.colourType === 4 ? 'yes' : 'no'}`,
      )
    }

    console.log(
      `    corner pixel  rgb(${corner.r}, ${corner.g}, ${corner.b}) alpha ${corner.a}  —  #${[
        corner.r,
        corner.g,
        corner.b,
      ]
        .map((v) => v.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase()}`,
    )
    console.log(
      `    background    ${
        corner.a === 0 ? 'transparent at corners — already has alpha' : 'opaque background — needs removing'
      }`,
    )

    try {
      const stats = await sharp(logo.file).stats()
      const { r, g, b } = stats.dominant
      console.log(
        `    dominant      rgb(${r}, ${g}, ${b})  —  #${[r, g, b]
          .map((v) => v.toString(16).padStart(2, '0'))
          .join('')
          .toUpperCase()}`,
      )
    } catch {
      /* stats are best-effort */
    }
  }

  console.log(`\n${'─'.repeat(72)}\n`)
}

/* --------------------------------------------------------------------------- */
/* prepare                                                                       */
/* --------------------------------------------------------------------------- */

async function prepare() {
  const logos = listLogos()

  if (!logos.length) {
    console.log('No PNG files found in public/logo')
    return
  }

  mkdirSync(OUT_DIR, { recursive: true })

  console.log(`\nGenerating derivatives into public/logo/derived\n${'─'.repeat(72)}`)

  for (const logo of logos) {
    const base = describe(logo.name)
    const slug = base
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    // 1. Transparent background variant — skipped if the corners are already
    //    transparent, so an existing alpha badge is not damaged.
    const corner = await cornerColours(logo.file)
    const needsRemoval = corner.a !== 0
    const transparent = needsRemoval
      ? await removeBackground(logo.file, corner)
      : sharp(logo.file)

    await transparent.toFile(join(OUT_DIR, `${slug}-transparent.png`))

    // 2. WebP — roughly a third of the PNG size at the same visual quality.
    await sharp(await transparent.toBuffer())
      .webp({ quality: 88, effort: 6 })
      .toFile(join(OUT_DIR, `${slug}.webp`))

    // 3. Favicon / app icon sizes from the transparent version.
    for (const size of [32, 180, 192, 512]) {
      await sharp(await transparent.toBuffer())
        .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png({ compressionLevel: 9 })
        .toFile(join(OUT_DIR, `${slug}-${size}.png`))
    }

    // 4. Stable, committed copies in public/brand/.
    //
    //    The square 1:1 badge becomes the monogram (navbar mark, favicon,
    //    Instagram avatar). The landscape badge becomes the horizontal
    //    lockup (footer, wide placements).
    //
    //    These live in public/brand/ rather than public/logo/derived/ so they
    //    are committed to git and ship with the deployment.
    const header = readPngHeader(readFileSync(logo.file))
    const isSquare = header && Math.abs(header.width - header.height) <= header.width * 0.05

    const brandDir = resolve(OUT_DIR, '../../brand')
    mkdirSync(brandDir, { recursive: true })

    const stem = isSquare ? 'badge-monogram' : 'badge-horizontal'

    await sharp(await transparent.toBuffer())
      .resize(isSquare ? 512 : 1000, isSquare ? 512 : 667, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png({ compressionLevel: 9 })
      .toFile(join(brandDir, `${stem}.png`))

    await sharp(await transparent.toBuffer())
      .webp({ quality: 90 })
      .toFile(join(brandDir, `${stem}.webp`))

    if (isSquare) {
      // 512px square for the Apple touch icon and the Instagram avatar.
      await sharp(await transparent.toBuffer())
        .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png({ compressionLevel: 9 })
        .toFile(join(brandDir, 'badge-monogram-512.png'))

      // The Instagram profile image.
      await sharp(await transparent.toBuffer())
        .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png({ compressionLevel: 9 })
        .toFile(join(brandDir, 'instagram-profile.png'))

      await sharp(await transparent.toBuffer())
        .webp({ quality: 90 })
        .toFile(join(brandDir, 'instagram-profile.webp'))

      console.log(`    monogram       → public/brand/badge-monogram.png / .webp`)
      console.log(`    apple icon     → public/brand/badge-monogram-512.png`)
      console.log(`    instagram      → public/brand/instagram-profile.png (512)`)
    } else {
      console.log(`    horizontal     → public/brand/badge-horizontal.png / .webp`)
    }

    const original = formatBytes(logo.bytes)
    const derived = formatBytes(statSync(join(OUT_DIR, `${slug}-transparent.png`)).size)
    const webp = formatBytes(statSync(join(OUT_DIR, `${slug}.webp`)).size)

    console.log(`\n  ${logo.name}`)
    console.log(`    original        ${original}`)
    console.log(`    transparent     ${derived}   → ${slug}-transparent.png`)
    console.log(`    webp            ${webp}   → ${slug}.webp`)
    console.log(`    icons           32 / 180 / 192 / 512   → ${slug}-{size}.png`)
  }

  console.log(`\n${'─'.repeat(72)}\n`)
}

/* --------------------------------------------------------------------------- */

if (mode === 'prepare') await prepare()
else await inspect()
