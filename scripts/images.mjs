// Turns every file in assets/originals into responsive AVIF and WebP files in
// public/images, and records the sizes for the <Picture> component.
// Usage: npm run images
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = 'assets/originals'
const TARGET = 'public/images'
const WIDTHS = [480, 800, 1200, 1600, 2200, 2880]

await mkdir(TARGET, { recursive: true })

const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0)
const expected = new Set()

const files = (await readdir(SOURCE)).filter((file) => /\.(jpe?g|png|webp|tiff?)$/i.test(file)).sort()

const entries = await Promise.all(
  files.map(async (file) => {
    const name = path.parse(file).name
    const source = path.join(SOURCE, file)
    const { autoOrient } = await sharp(source).metadata()
    const { width, height } = autoOrient
    const widths = WIDTHS.filter((w) => w < width)
    if (widths.length < WIDTHS.length) widths.push(width)
    const sourceTime = await modified(source)
    await Promise.all(
      widths.flatMap((w) =>
        ['avif', 'webp'].map(async (format) => {
          const output = `${name}-${w}.${format}`
          expected.add(output)
          // Unchanged images are skipped, so re-running is quick.
          if ((await modified(path.join(TARGET, output))) > sourceTime) return
          const image = sharp(source).autoOrient().resize({ width: w })
          await (format === 'avif' ? image.avif({ quality: 52, effort: 4 }) : image.webp({ quality: 76 })).toFile(
            path.join(TARGET, output),
          )
        }),
      ),
    )
    return [name, { width, height, widths }]
  }),
)

// Remove files that no longer have an original.
for (const file of await readdir(TARGET)) {
  if (!expected.has(file)) await rm(path.join(TARGET, file))
}

await writeFile('src/config/images.generated.json', JSON.stringify(Object.fromEntries(entries), null, 2) + '\n')
console.log(`Optimised ${entries.length} images.`)
