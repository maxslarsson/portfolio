import { readFile, writeFile } from "node:fs/promises"
import sharp from "sharp"

const root = new URL("../", import.meta.url)
const vellum = "#f2efe6"
const mark = await readFile(new URL("public/favicon.svg", root))
const { width: markUnits } = await sharp(mark).metadata()

const rasterize = (size: number) => sharp(mark, { density: (72 * size) / markUnits })

function le(byteLength: number, value: number) {
  const bytes = Buffer.alloc(byteLength)
  bytes.writeUIntLE(value, 0, byteLength)
  return bytes
}

function ico(png: Buffer, size: number) {
  const iconDir = { reserved: le(2, 0), type: le(2, 1), imageCount: le(2, 1) }
  const entry = {
    width: le(1, size),
    height: le(1, size),
    paletteSize: le(1, 0),
    reserved: le(1, 0),
    planes: le(2, 1),
    bitsPerPixel: le(2, 32),
    dataSize: le(4, png.length),
    dataOffset: le(4, 6 + 16),
  }
  return Buffer.concat([...Object.values(iconDir), ...Object.values(entry), png])
}

function tile(size: number, markSize: number) {
  const margin = (size - markSize) / 2
  return rasterize(markSize)
    .flatten({ background: vellum })
    .extend({ top: margin, bottom: margin, left: margin, right: margin, background: vellum })
    .png()
    .toBuffer()
}

const outputs: { path: string; render: () => Promise<Buffer> }[] = [
  { path: "public/favicon.ico", render: async () => ico(await rasterize(32).png().toBuffer(), 32) },
  { path: "public/apple-touch-icon.png", render: () => tile(180, 132) },
]

for (const { path, render } of outputs) {
  await writeFile(new URL(path, root), await render())
}
