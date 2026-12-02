/**
 * Renders the social preview image and the Apple touch icon from the SVG
 * template.
 *
 * Run with `npm run og` after `npm install`.
 *
 * Social platforms (Facebook, WhatsApp, LinkedIn, X) do not render SVG
 * preview images, so a PNG has to be generated. `sharp` is used as a
 * devDependency for this step only — it is not part of the site bundle.
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const templatePath = resolve(__dirname, './og-template.svg')
const publicDir = resolve(__dirname, '../public')

let sharp
try {
  ;({ default: sharp } = await import('sharp'))
} catch {
  console.error(
    '✖ sharp is not installed.\n  Run `npm install` first, then `npm run og` again.',
  )
  process.exit(1)
}

const template = readFileSync(templatePath)

/** @type {{file:string, width:number, height:number, background:string}[]} */
const targets = [
  { file: 'og-cover.png', width: 1200, height: 630, background: '#102C50' },
]

for (const target of targets) {
  const output = resolve(publicDir, target.file)

  await sharp(template, { density: 144 })
    .resize(target.width, target.height, { fit: 'cover' })
    .png({ compressionLevel: 9, quality: 90 })
    .toFile(output)

  console.log(`✔ ${target.file} written`)
}

// The Apple touch icon is rendered from the real favicon so the two can never
// drift apart.
const faviconSvg = resolve(publicDir, 'favicon.svg')

await sharp(readFileSync(faviconSvg), { density: 384 })
  .resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9 })
  .toFile(resolve(publicDir, 'apple-touch-icon.png'))

console.log('✔ apple-touch-icon.png written (180×180, from favicon.svg)')

// A copy of the SVG is kept in public/ as a vector fallback.
writeFileSync(resolve(publicDir, 'og-cover.svg'), template, 'utf8')
console.log('✔ og-cover.svg written')
