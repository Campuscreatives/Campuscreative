import { readdirSync, statSync, unlinkSync } from 'node:fs'
import { resolve, basename } from 'node:path'
import sharp from 'sharp'

const dir = resolve(process.cwd(), 'public/projects/subwikhas-hub')

for (const file of readdirSync(dir).filter((f) => f.endsWith('.png'))) {
  const input = resolve(dir, file)
  const output = resolve(dir, file.replace(/\.png$/, '.webp'))
  const meta = await sharp(input).metadata()

  await sharp(input)
    .resize({ width: 1440, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(output)

  const before = statSync(input).size
  const after = statSync(output).size
  console.log(
    `${file.padEnd(26)} ${meta.width}x${meta.height}  ${(before / 1024).toFixed(0)}kB -> ${(after / 1024).toFixed(0)}kB`,
  )
  unlinkSync(input)
}
