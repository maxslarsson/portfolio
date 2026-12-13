import sharp from "sharp"

const WIDTH = 240
const INK = [21, 24, 26]
const BLACK = 0.1
const WHITE = 0.9
const GAMMA = 1.4

const STAIRWELL_LUMINANCE = [0.4, 0.46]
const STAIRWELL_CHROMA = [0.12, 0.16]

const ATKINSON_NEIGHBOURS = [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]]
const ATKINSON_DIVISOR = 8

const { data, info } = await sharp("src/assets/headshot.png")
  .resize({ width: WIDTH })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const w = info.width
const h = info.height
const ramp = (v, [from, to]) => Math.min(1, Math.max(0, (v - from) / (to - from)))
const stairwell = (l, chroma) => ramp(l, STAIRWELL_LUMINANCE) * (1 - ramp(chroma, STAIRWELL_CHROMA))
const lum = new Float32Array(w * h)
for (let i = 0; i < w * h; i++) {
  const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]].map((v) => v / 255)
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b
  const chroma = Math.max(r, g, b) - Math.min(r, g, b)
  const level = ramp(l, [BLACK, WHITE]) ** GAMMA
  lum[i] = level + (1 - level) * stairwell(l, chroma)
}

const out = Buffer.alloc(w * h * 4)
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const i = y * w + x
    const ink = lum[i] < 0.5
    const err = (lum[i] - (ink ? 0 : 1)) / ATKINSON_DIVISOR
    for (const [dx, dy] of ATKINSON_NEIGHBOURS) {
      const nx = x + dx
      const ny = y + dy
      if (nx >= 0 && nx < w && ny < h) lum[ny * w + nx] += err
    }
    if (ink) out.set([...INK, 255], i * 4)
  }
}

await sharp(out, { raw: { width: w, height: h, channels: 4 } })
  .png({ palette: true, colours: 2 })
  .toFile("src/assets/headshot-print.png")
console.log(`src/assets/headshot-print.png ${w}x${h}`)
