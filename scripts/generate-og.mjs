/**
 * Renders the social preview image, the favicon and the Apple touch icon.
 *
 * Run with `npm run og` — which first exports the badge artwork from
 * public/logo/ (see scripts/logo-assets.mjs), so the whole set is generated
 * from one source.
 *
 * Social platforms (Facebook, WhatsApp, LinkedIn, X) do not render SVG
 * preview images, so a PNG has to be generated. `sharp` is used as a
 * devDependency for this step only — it is not part of the site bundle.
 *
 * The CampusCreatives badge is cream artwork, so it is always presented on a
 * navy tile. That gives it strong contrast in a browser tab (where a cream
 * disc on white would almost disappear) and keeps one consistent treatment
 * across the site, the tab icon and the social preview.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const templatePath = resolve(__dirname, './og-template.svg')
const publicDir = resolve(__dirname, '../public')
const badgePath = resolve(publicDir, 'brand/badge-monogram.png')

/** The brand navy, used as the tile behind the badge. */
const NAVY = { r: 16, g: 44, b: 80, alpha: 1 }

let sharp
try {
  ;({ default: sharp } = await import('sharp'))
} catch {
  console.error(
    '✖ sharp is not installed.\n  Run `npm install` first, then `npm run og` again.',
  )
  process.exit(1)
}

/* ---------------------------------------------------------------------------
 * Inject the badge into the social preview template
 * --------------------------------------------------------------------------- */

if (!existsSync(badgePath)) {
  console.error(
    '✖ The CampusCreatives badge was not found.\n' +
      `  Expected: ${badgePath}\n\n` +
      '  Run `npm run logos:prepare` first — it exports the badge artwork\n' +
      '  from public/logo/ into public/brand/.\n' +
      '  Then run `npm run og` again.',
  )
  process.exit(1)
}

const badgeBuffer = readFileSync(badgePath)
const badgeBase64 = badgeBuffer.toString('base64')
const badgeDataUri = `data:image/png;base64,${badgeBase64}`

const template = readFileSync(templatePath, 'utf8').replace(
  '{{MARK_DATA_URI}}',
  badgeDataUri,
)

/* ---------------------------------------------------------------------------
 * A badge on a navy tile
 * --------------------------------------------------------------------------- */

/**
 * Composites the badge onto a navy rounded square.
 * @param {number} size  Outer edge, in pixels.
 */
async function badgeTile(size, insetRatio = 0.07) {
  const inner = Math.round(size * (1 - insetRatio * 2))
  const offset = Math.round((size - inner) / 2)

  const badgeInner = await sharp(badgeBuffer)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()

  return sharp({
    create: { width: size, height: size, channels: 4, background: NAVY },
  })
    .composite([{ input: badgeInner, top: offset, left: offset }])
    .png({ compressionLevel: 9 })
}

/* ---------------------------------------------------------------------------
 * Render
 * --------------------------------------------------------------------------- */

// Social preview — 1200x630, the size Facebook, WhatsApp, LinkedIn and X use.
await sharp(Buffer.from(template), { density: 144 })
  .resize(1200, 630, { fit: 'cover' })
  .png({ compressionLevel: 9, quality: 90 })
  .toFile(resolve(publicDir, 'og-cover.png'))

console.log('✔ og-cover.png written (1200×630)')

// A vector copy of the template, with the badge still referenced as a file.
writeFileSync(resolve(publicDir, 'og-cover.svg'), template, 'utf8')
console.log('✔ og-cover.svg written')

// The browser tab icon — the badge on a navy tile, 512px.
await (await badgeTile(512)).toFile(resolve(publicDir, 'favicon.png'))
console.log('✔ favicon.png written (512×512)')

// A self-contained SVG favicon — the badge is embedded as a data URI so the
// file works on its own, with no external references to resolve.
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <title>CampusCreatives</title>
  <rect width="512" height="512" rx="130" fill="#102C50"/>
  <image href="${badgeDataUri}" x="36" y="36" width="440" height="440" preserveAspectRatio="xMidYMid meet"/>
</svg>
`

writeFileSync(resolve(publicDir, 'favicon.svg'), faviconSvg, 'utf8')
console.log('✔ favicon.svg written (512×512, self-contained)')

// The Apple touch icon — added to a home screen, so it needs the opaque tile.
await (await badgeTile(180)).toFile(resolve(publicDir, 'apple-touch-icon.png'))
console.log('✔ apple-touch-icon.png written (180×180)')
