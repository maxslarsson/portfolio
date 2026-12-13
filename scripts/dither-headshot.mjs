import sharp from "sharp"

const HEAD_AND_SHOULDERS = { left: 40, top: 30, width: 300, height: 400 }
const WIDTH = 400
const INK = [21, 24, 26]
const BLACK = 0.1
const WHITE = 0.9
const GAMMA = 1.25

const STAIRWELL_LUMINANCE = [0.4, 0.46]
const STAIRWELL_CHROMA = [0.12, 0.16]

// head and shoulders in fractions of the crop; everything outside prints as paper
const HEAD = { x: 0.49, y: 0.38, rx: 0.31, ry: 0.27 }
const SHOULDERS = { top: 0.58, full: 0.82, neck: 0.2 }
// the face and neck: skin lit with cool light is as grey as the stairwell, so the stairwell test stays off it
const FACE = { x: 0.49, y: 0.47, rx: 0.2, ry: 0.24 }
const EDGE = 0.04

const FLOYD_STEINBERG = [[1, 0, 7], [-1, 1, 3], [0, 1, 5], [1, 1, 1]]
const FLOYD_STEINBERG_DIVISOR = 16

const { data, info } = await sharp("src/assets/headshot.png")
  .extract(HEAD_AND_SHOULDERS)
  .resize({ width: WIDTH, kernel: "lanczos3" })
  .sharpen({ sigma: 1 })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const w = info.width
const h = info.height
const ramp = (v, [from, to]) => Math.min(1, Math.max(0, (v - from) / (to - from)))
const stairwell = (l, chroma) => ramp(l, STAIRWELL_LUMINANCE) * (1 - ramp(chroma, STAIRWELL_CHROMA))
const inside = (x, y, { x: cx, y: cy, rx, ry }) => 1 - ramp(Math.hypot((x - cx) / rx, (y - cy) / ry), [1, 1 + EDGE / rx])
const subject = (x, y) => {
  const head = inside(x, y, HEAD)
  const halfWidth = SHOULDERS.neck + ramp(y, [SHOULDERS.top, SHOULDERS.full]) * (0.5 - SHOULDERS.neck + EDGE)
  const body = ramp(y, [SHOULDERS.top - EDGE, SHOULDERS.top]) * (1 - ramp(Math.abs(x - 0.5), [halfWidth - EDGE, halfWidth]))
  return Math.max(head, body)
}
const lum = new Float32Array(w * h)
for (let i = 0; i < w * h; i++) {
  const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]].map((v) => v / 255)
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b
  const chroma = Math.max(r, g, b) - Math.min(r, g, b)
  const level = ramp(l, [BLACK, WHITE]) ** GAMMA
  const x = (i % w) / w
  const y = Math.floor(i / w) / h
  const background = Math.max(stairwell(l, chroma) * (1 - inside(x, y, FACE)), 1 - subject(x, y))
  lum[i] = level + (1 - level) * background
}

const out = Buffer.alloc(w * h * 4)
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const i = y * w + x
    const ink = lum[i] < 0.5
    const err = lum[i] - (ink ? 0 : 1)
    for (const [dx, dy, weight] of FLOYD_STEINBERG) {
      const nx = x + dx
      const ny = y + dy
      if (nx >= 0 && nx < w && ny < h) lum[ny * w + nx] += (err * weight) / FLOYD_STEINBERG_DIVISOR
    }
    if (ink) out.set([...INK, 255], i * 4)
  }
}

await sharp(out, { raw: { width: w, height: h, channels: 4 } })
  .png({ palette: true, colours: 2 })
  .toFile("src/assets/headshot-print.png")
console.log(`src/assets/headshot-print.png ${w}x${h}`)
