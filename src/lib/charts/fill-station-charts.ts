import type { PointOptionsObject } from "highcharts"
import { flashPartitionMiB, imageSizesMiB, type Year } from "./fill-station.ts"
import { markCustom, muted, rowLabel, type ChartOptions, type Mark } from "./theme.ts"

const imageFill = "#d4d4d4"
const track = "#262626"

const narrowestPlot = 280
const labelSize = 12
const minTargetPx = 24
const minBarPx = 3
const headingHeight = 16
const barGap = 6
const rowGap = 20
const legendHeight = 32

const round2 = (n: number) => Math.round(n * 100) / 100

export function mib(n: number) {
  const digits = n >= 100 ? 0 : 2
  return `${n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })} MiB`
}

function share(part: number, whole: number) {
  const percent = (part / whole) * 100
  return `${percent < 1 ? percent.toFixed(1) : Math.round(percent)}%`
}

function change(before: number, after: number, since: Year) {
  const ratio = (after - before) / before
  return `${Math.round(Math.abs(ratio) * 100)}% ${ratio < 0 ? "smaller" : "larger"} than in ${since}`
}

const markId = (year: Year, part: string) => `${year.replace("–", "-")}-${part}`

interface Segment extends Mark {
  id: string
  size: number
  label?: string
  labelColor?: string
}

/** One stacked series: a segment in every row, in row order. */
interface Stack {
  name: string
  color?: string
  segments: Segment[]
}

function point({ id, size, label, labelColor, title, value, details }: Segment, scale: number): PointOptionsObject {
  const narrowestWidth = (size / scale) * narrowestPlot
  const labelFits = label !== undefined && label.length * labelSize * 0.6 + 16 <= narrowestWidth
  return {
    id,
    y: size,
    custom: markCustom({ title, value, details }),
    dataLabels: labelFits ? { enabled: true, format: label, ...(labelColor && { color: labelColor }) } : undefined,
    // a transparent border widens the hover target of a bar too thin to point at
    ...(narrowestWidth < minTargetPx ? { borderWidth: 16, borderColor: "transparent" } : {}),
  }
}

function barChart(barHeight: number, scale: number, rows: { name: string; value: string }[], stacks: Stack[], legend = false): ChartOptions {
  const band = headingHeight + barGap + barHeight + rowGap
  return {
    chart: {
      type: "bar",
      height: (legend ? legendHeight : 0) + rows.length * band - rowGap,
      // the axis pads the last row like the others; pushing that padding below the chart ends it at the last bar
      marginBottom: -rowGap,
    },
    legend: { enabled: legend },
    // each row's heading sits at the top of its band, and its bar below it
    xAxis: { categories: rows.map(({ name, value }) => rowLabel(name, value)), labels: { y: 12 - band / 2 } },
    // room past the end of the scale for a thin last segment to reach its minimum length, so it stays in the plot, where taps count
    yAxis: { max: scale * (1 + minBarPx / narrowestPlot) },
    plotOptions: {
      bar: {
        pointWidth: barHeight,
        pointPlacement: (headingHeight + barGap + barHeight / 2 - band / 2) / band,
        minPointLength: minBarPx,
      },
    },
    series: stacks.map(({ name, color, segments }) => ({ type: "bar", name, color, data: segments.map((segment) => point(segment, scale)) })),
  }
}

const parts = [
  { part: "kernel", name: "Kernel" },
  { part: "rootfs", name: "Root filesystem" },
  { part: "other", name: "Other" },
] as const

export function imageParts() {
  const years = ["2025–26", "2026–27"] as const
  const scale = Math.max(...years.map((year) => imageSizesMiB[year].image))
  const stacks = parts.map(({ part, name }): Stack => ({
    name,
    segments: years.map((year, row) => {
      const { kernel, rootfs, image } = imageSizesMiB[year]
      const size = { kernel, rootfs, other: round2(image - kernel - rootfs) }[part]
      const previous = years[row - 1]
      const details = [`${share(size, image)} of the ${mib(image)} image`]
      if (part === "other") details.push("The image minus its kernel and root filesystem")
      else if (previous) details.push(change(imageSizesMiB[previous][part], size, previous))
      return { id: markId(year, part), title: `${name}, ${year}`, value: mib(size), details, size, label: size.toFixed(2) }
    }),
  }))
  const rows = years.map((year) => ({ name: year, value: mib(imageSizesMiB[year].image) }))
  return barChart(28, scale, rows, stacks, true)
}

export function stockImage() {
  const stock = imageSizesMiB["2024–25"].image
  const current = imageSizesMiB["2026–27"].image
  const image = (year: Year, size: number, details: string[]): Segment => ({
    id: markId(year, "image"),
    title: `Whole image, ${year}`,
    value: mib(size),
    details,
    size,
  })
  return barChart(
    24,
    stock,
    [
      { name: "2024–25, Raspberry Pi OS", value: mib(stock) },
      { name: "2026–27, MixOS", value: mib(current) },
    ],
    [
      {
        name: "Whole image",
        color: imageFill,
        segments: [
          image("2024–25", stock, [
            "The stock Raspberry Pi OS Lite (64-bit) image of 19 November 2024",
            `${Math.round(stock / current)} times the size of the 2026–27 image`,
          ]),
          image("2026–27", current, [`${share(current, stock)} of the size of the stock image`]),
        ],
      },
    ],
  )
}

export function flashPartition() {
  const image = imageSizesMiB["2026–27"].image
  const free = round2(flashPartitionMiB - image)
  const ofPartition = (size: number) => `${share(size, flashPartitionMiB)} of the ${mib(flashPartitionMiB)} flash partition`
  return barChart(
    28,
    flashPartitionMiB,
    [{ name: "Flash partition", value: `${image.toFixed(2)} of ${mib(flashPartitionMiB)}` }],
    [
      {
        name: "Whole image",
        color: imageFill,
        segments: [
          {
            id: markId("2026–27", "image"),
            title: "Whole image, 2026–27",
            value: mib(image),
            details: [ofPartition(image)],
            size: image,
            label: share(image, flashPartitionMiB),
            labelColor: "#0b0b0b",
          },
        ],
      },
      {
        name: "Free space",
        color: track,
        segments: [
          { id: "free", title: "Free space", value: mib(free), details: [ofPartition(free)], size: free, label: `${mib(free)} free`, labelColor: muted },
        ],
      },
    ],
  )
}
