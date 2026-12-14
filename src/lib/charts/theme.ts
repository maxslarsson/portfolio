import type { Options } from "highcharts"

export const ink = "#ffffff"
export const muted = "#a3a3a3"
const surface = "#000000"
export const imageFill = "#d4d4d4"
export const track = "#262626"

/** What a point's tooltip shows, as plain text. */
export interface Mark {
  title: string
  value: string
  details: string[]
}

export const escapeHtml = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")

/** A point's `custom` field, which the tooltip format below reads. Highcharts reads format output as HTML, so the text is escaped. */
export const markCustom = ({ title, value, details }: Mark): Mark => ({ title: escapeHtml(title), value: escapeHtml(value), details: details.map(escapeHtml) })

export const markFormat =
  `<div style="width: max-content; max-width: 264px">` +
  `<span style="display: block">{point.custom.title}</span>` +
  `<span style="display: block; margin-top: 2px; color: ${ink}; font-size: 16px; font-weight: bold">{point.custom.value}</span>` +
  `{#each point.custom.details}<span style="display: block; margin-top: 6px">{this}</span>{/each}` +
  `</div>`

const markText = "{point.custom.title}, {point.custom.value}{#each point.custom.details}. {this}{/each}"

export const theme: Options = {
  accessibility: {
    // the arrow keys step through every point in one order. Otherwise left and right switch series, and with reversedStacks off, right goes left
    keyboardNavigation: { seriesNavigation: { mode: "serialize" } },
    point: { descriptionFormat: markText },
  },
  chart: { backgroundColor: "transparent", spacing: [0, 0, 0, 0], style: { fontFamily: "inherit" } },
  colors: ["#338ced", "#e76624", "#00a888"],
  credits: { enabled: false },
  title: { text: undefined },
  legend: {
    align: "left",
    verticalAlign: "top",
    padding: 0,
    margin: 16,
    itemDistance: 16,
    symbolRadius: 2,
    symbolHeight: 11,
    symbolWidth: 11,
    itemStyle: { color: muted, cursor: "default", fontSize: "13px", fontWeight: "normal" },
    itemHoverStyle: { color: ink },
  },
  tooltip: {
    outside: true,
    backgroundColor: "#111111",
    borderColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 6,
    padding: 12,
    shadow: false,
    useHTML: true,
    style: { color: "rgba(255, 255, 255, 0.75)", fontSize: "13px", lineHeight: "1.45", whiteSpace: "normal", zIndex: 60 },
    headerFormat: "",
    pointFormat: markFormat,
  },
  xAxis: {
    accessibility: { enabled: false },
    lineWidth: 0,
    tickLength: 0,
    labels: { align: "left", reserveSpace: false, x: 0, style: { color: muted, fontSize: "13px", whiteSpace: "nowrap" } },
  },
  yAxis: { accessibility: { enabled: false }, visible: false, min: 0, startOnTick: false, endOnTick: false, maxPadding: 0, reversedStacks: false },
  plotOptions: {
    series: { inactiveOtherPoints: true, states: { inactive: { opacity: 0.3 } } },
    bar: {
      stacking: "normal",
      borderRadius: { radius: 4, scope: "point", where: "all" },
      // a border in the page color draws the gap between stacked segments
      borderWidth: 2,
      borderColor: surface,
      dataLabels: { inside: true, align: "left", x: 6, color: ink, style: { fontSize: "12px", fontWeight: "normal", textOutline: "none" } },
    },
  },
}
