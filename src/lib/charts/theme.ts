import type { Options } from "highcharts"

export const ink = "#ffffff"
export const muted = "#a3a3a3"
export const surface = "#000000"

/** What a point's tooltip shows, as plain text. */
export interface Mark {
  title: string
  value: string
  details: string[]
}

const escapeHtml = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")

/** A point's `custom` field, which the tooltip format below reads. Highcharts reads format output as HTML, so the text is escaped. */
export const markCustom = ({ title, value, details }: Mark): Mark => ({ title: escapeHtml(title), value: escapeHtml(value), details: details.map(escapeHtml) })

/** Options for one chart. Its height is fixed, so the page can reserve the space before the chart draws. */
export type ChartOptions = Options & { chart: { height: number } }

/** A row heading: the muted name, then the value in white. */
export const rowLabel = (name: string, value: string) => `${name}\u2002<span style="color: ${ink}; font-weight: bold">${value}</span>`

const markFormat = `{point.custom.title}<br><span style="color: ${ink}; font-size: 16px; font-weight: bold">{point.custom.value}</span>{#each point.custom.details}<br>{this}{/each}`

export const theme: Options = {
  // the accessibility module is not loaded, and this is the documented way to silence its warning
  accessibility: { enabled: false },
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
    padding: 10,
    shadow: false,
    style: { color: "rgba(255, 255, 255, 0.75)", fontSize: "13px", width: 288, zIndex: 60 },
    headerFormat: "",
    pointFormat: markFormat,
  },
  xAxis: {
    lineWidth: 0,
    tickLength: 0,
    labels: { align: "left", reserveSpace: false, x: 0, style: { color: muted, fontSize: "13px", whiteSpace: "nowrap" } },
  },
  yAxis: { visible: false, min: 0, startOnTick: false, endOnTick: false, maxPadding: 0, reversedStacks: false },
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
