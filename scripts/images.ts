import { readFile, writeFile } from "node:fs/promises"
import satori, { type Font } from "satori"
import sharp from "sharp"

const root = new URL("../", import.meta.url)
const vellum = "#f2efe6"
const ink = "#1b1b1b"
const graphite = "#4a4d4f"
const construction = "#9aa3a8"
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

type Style = Record<string, string | number>
type Child = Node | string
type Node = { type: string; props: Record<string, unknown> }

const h = (type: string, props: Record<string, unknown>, ...children: Child[]): Node => ({ type, props: { ...props, children } })
const box = (style: Style, ...children: Child[]) => h("div", { style: { position: "absolute", display: "flex", ...style } }, ...children)
const rule = (left: number, top: number, width: number, height: number, color = ink) => box({ left, top, width, height, backgroundColor: color })
const mono = (fontSize: number, color = ink): Style => ({ fontFamily: "Martian Mono", fontSize, color })

const fontFile = (file: string) => readFile(new URL(`node_modules/@fontsource/${file}`, root))
const fonts: Font[] = [
  { name: "Sofia Sans Condensed", weight: 300, data: await fontFile("sofia-sans-condensed/files/sofia-sans-condensed-latin-300-normal.woff") },
  { name: "Sofia Sans Condensed", weight: 600, data: await fontFile("sofia-sans-condensed/files/sofia-sans-condensed-latin-600-normal.woff") },
  { name: "Martian Mono", weight: 400, data: await fontFile("martian-mono/files/martian-mono-latin-400-normal.woff") },
]

const W = 1200
const H = 630
const sheet = (...children: Child[]) =>
  satori(h("div", { style: { display: "flex", width: "100%", height: "100%", backgroundColor: vellum } }, ...children), {
    width: W,
    height: H,
    fonts,
    pointScaleFactor: 4,
  })

async function inkBox(node: Node) {
  const svg = await sheet(node)
  const coordinates = [...svg.matchAll(/ d="([^"]+)"/g)].flatMap(([, d]) => d.match(/-?[\d.]+/g)!.map(Number))
  const xs = coordinates.filter((_, i) => i % 2 === 0)
  const ys = coordinates.filter((_, i) => i % 2 === 1)
  return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) }
}

async function shareCard() {
  const trim = 8
  const inset = 36
  const band = inset - trim
  const zoneW = (W - 2 * inset) / 8
  const zoneH = (H - 2 * inset) / 4
  const across = [1, 2, 3].map((i) => Math.floor(inset + i * zoneW))
  const xs = [...across, ...across.map((x) => W - 1 - x).reverse()]
  const ys = [Math.floor(inset + zoneH), H - 1 - Math.floor(inset + zoneH)]

  const zoneLabel = (left: number, top: number, width: number, height: number, text: string) =>
    box({ left, top, width, height, alignItems: "center", justifyContent: "center", ...mono(13) }, text)
  const zones = [
    ...Array.from({ length: 8 }, (_, i) => [
      zoneLabel(inset + i * zoneW, trim + 1, zoneW, band - 1, String(8 - i)),
      zoneLabel(inset + i * zoneW, H - inset, zoneW, band - 1, String(8 - i)),
    ]),
    ...Array.from({ length: 4 }, (_, j) => [
      zoneLabel(trim + 1, inset + j * zoneH, band - 1, zoneH, "DCBA"[j]),
      zoneLabel(W - inset, inset + j * zoneH, band - 1, zoneH, "DCBA"[j]),
    ]),
  ].flat()
  const ticks = [
    ...xs.flatMap((x) => [rule(x, trim, 1, band), rule(x, H - inset, 1, band)]),
    ...ys.flatMap((y) => [rule(trim, y, band, 1), rule(W - inset, y, band, 1)]),
    rule(W / 2 - 1, trim, 2, band + 14),
    rule(W / 2 - 1, H - inset - 14, 2, band + 14),
    rule(trim, H / 2 - 1, band + 14, 2),
    rule(W - inset - 14, H / 2 - 1, band + 14, 2),
  ]

  const nameSize = 168
  const name = (text: string, left = 0, top = 0) =>
    box({ left, top, fontFamily: "Sofia Sans Condensed", fontWeight: 300, fontSize: nameSize, lineHeight: 1, letterSpacing: -0.01 * nameSize, color: ink }, text)
  const word = await inkBox(name("MAX LARSSON"))
  const letter = await inkBox(name("L"))
  const baseline = 296
  const nameLeft = Math.round(inset + 44 - word.left)
  const nameTop = baseline - letter.bottom
  const capLine = Math.round(nameTop + letter.top)
  const x0 = Math.floor(nameLeft + word.left)
  const x1 = Math.ceil(nameLeft + word.right) - 1
  const dimension = baseline + 56
  const tracking = 3.8
  const arrow = (left: number, d: string) =>
    h("svg", { width: 14, height: 6, viewBox: "0 0 14 6", style: { position: "absolute", left, top: dimension - 2.5 } }, h("path", { d, fill: ink }))

  const cell = (style: Style, label: string, value: Child) =>
    h(
      "div",
      { style: { display: "flex", flexDirection: "column", boxSizing: "border-box", padding: "7px 9px", ...style } },
      h("div", { style: mono(11, graphite) }, label),
      h("div", { style: { display: "flex", flexGrow: 1, alignItems: "center", justifyContent: "center" } }, value),
    )
  const titleLeft = xs[3]
  const titleTop = H - inset - 118
  const titleRule = `1.25px solid ${ink}`

  return sheet(
    box({ left: trim, top: trim, width: W - 2 * trim, height: H - 2 * trim, boxSizing: "border-box", border: `1px solid ${ink}` }),
    box({ left: inset, top: inset, width: W - 2 * inset, height: H - 2 * inset, boxSizing: "border-box", border: `2px solid ${ink}` }),
    ...ticks,
    ...zones,
    rule(inset + 2, capLine - 1, W - 2 * inset - 4, 1, construction),
    rule(inset + 2, baseline, W - 2 * inset - 4, 1, construction),
    name("MAX LARSSON", nameLeft, nameTop),
    rule(x0, baseline + 8, 1, dimension - baseline + 2),
    rule(x1, baseline + 8, 1, dimension - baseline + 2),
    rule(x0 + 1, dimension, x1 - x0 - 1, 1),
    arrow(x0 + 1, "M0 3L14 0V6Z"),
    arrow(x1 - 14, "M14 3L0 0V6Z"),
    box(
      { left: x0 + 1, top: dimension - 15, width: x1 - x0 - 1, height: 31, alignItems: "center", justifyContent: "center" },
      h("div", { style: { display: "flex", padding: `0 ${16 - tracking}px 0 16px`, backgroundColor: vellum, letterSpacing: tracking, ...mono(19) } }, "FLIGHT AND EMBEDDED SOFTWARE"),
    ),
    box(
      {
        left: titleLeft,
        top: titleTop,
        width: W - inset - 2 - titleLeft,
        height: H - inset - 2 - titleTop,
        flexDirection: "column",
        boxSizing: "border-box",
        borderTop: titleRule,
        borderLeft: titleRule,
      },
      cell({ height: 62, borderBottom: titleRule }, "TITLE", h("div", { style: { fontFamily: "Sofia Sans Condensed", fontWeight: 600, fontSize: 26, color: ink } }, "PORTFOLIO")),
      h(
        "div",
        { style: { display: "flex", flexGrow: 1 } },
        cell({ width: xs[5] - titleLeft, borderRight: titleRule }, "DWG NO", h("div", { style: mono(16) }, "MAXLARSSON.DEV")),
        cell({ flexGrow: 1 }, "SHEET", h("div", { style: mono(16) }, "1 OF 1")),
      ),
    ),
  )
}

const outputs: { path: string; render: () => Promise<Buffer> }[] = [
  { path: "public/favicon.ico", render: async () => ico(await rasterize(32).png().toBuffer(), 32) },
  { path: "public/apple-touch-icon.png", render: () => tile(180, 132) },
  { path: "public/icon-192.png", render: () => tile(192, 140) },
  { path: "public/icon-512.png", render: () => tile(512, 376) },
  { path: "public/icon-maskable-512.png", render: () => tile(512, 368) },
  { path: "public/og.png", render: async () => sharp(Buffer.from(await shareCard())).png().toBuffer() },
]

for (const { path, render } of outputs) {
  await writeFile(new URL(path, root), await render())
}
