import type { Options } from "highcharts"

export const ink = "#15181a"
export const graphite = "#4b5458"
export const paper = "#f4f6f5"
export const live = "#c46508"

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

export const theme: Options = {
  // the accessibility module is not loaded, and this is the documented way to silence its warning
  accessibility: { enabled: false },
  chart: { backgroundColor: "transparent", spacing: [0, 0, 0, 0], style: { fontFamily: "inherit" } },
  colors: [graphite, paper, ink],
  credits: { enabled: false },
  title: { text: undefined },
  legend: {
    align: "left",
    verticalAlign: "top",
    padding: 0,
    margin: 16,
    itemDistance: 16,
    symbolRadius: 0,
    symbolHeight: 11,
    symbolWidth: 11,
    itemStyle: { color: graphite, cursor: "default", fontSize: "13px", fontWeight: "normal" },
    itemHoverStyle: { color: ink },
  },
  tooltip: {
    outside: true,
    backgroundColor: paper,
    borderColor: ink,
    borderWidth: 1,
    borderRadius: 0,
    padding: 12,
    shadow: false,
    useHTML: true,
    style: { color: ink, fontSize: "13px", lineHeight: "1.45", whiteSpace: "normal", zIndex: 60 },
    headerFormat: "",
    pointFormat: markFormat,
  },
  xAxis: {
    lineWidth: 0,
    tickLength: 0,
    labels: { align: "left", reserveSpace: false, x: 0, style: { color: graphite, fontSize: "13px", whiteSpace: "nowrap" } },
  },
  yAxis: { visible: false, min: 0, startOnTick: false, endOnTick: false, maxPadding: 0, reversedStacks: false },
  plotOptions: {
    series: { states: { inactive: { opacity: 1 } } },
    bar: {
      stacking: "normal",
      borderRadius: 0,
      borderWidth: 1,
      borderColor: ink,
      states: { hover: { brightness: 0, borderColor: live } },
      dataLabels: { inside: true, align: "left", x: 6, color: paper, style: { fontSize: "12px", fontWeight: "normal", textOutline: "none" } },
    },
  },
}
