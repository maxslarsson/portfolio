import Highcharts from "highcharts/esm/highcharts.js"
import { captureProjectEvent } from "@/lib/analytics"
import { charts, type ChartName } from "./registry.ts"
import { theme } from "./theme.ts"

Highcharts.setOptions(theme)

/** Draws every chart figure on the page and reports the first time a visitor inspects each mark. */
export function drawCharts() {
  for (const figure of document.querySelectorAll<HTMLElement>("[data-chart]")) {
    const chart = figure.dataset.chart as ChartName
    const inspected = new Set<string>()
    const events: Highcharts.PointEventsOptionsObject = {
      mouseOver() {
        const mark = this.options.id
        if (!mark || inspected.has(mark)) return
        inspected.add(mark)
        captureProjectEvent("project_chart_inspected", { chart, mark })
      },
    }
    const mount = figure.querySelector<HTMLElement>(".chart-mount")!
    // a chart only shows data, so clicks stop here and Highcharts' click actions, such as hiding a series from the legend, never run
    mount.addEventListener("click", (event) => event.stopPropagation(), { capture: true })
    Highcharts.chart(mount, Highcharts.merge(charts[chart](), { plotOptions: { series: { point: { events } } } }))
  }
}
