import Highcharts from "highcharts/esm/highcharts.js"
import { captureProjectEvent } from "@/lib/analytics"
import { theme } from "./theme.ts"

Highcharts.setOptions(theme)

export function drawChart(figure: HTMLElement) {
  const chart = figure.dataset.chart!
  const inspected = new Set<string>()
  const events: Highcharts.PointEventsOptionsObject = {
    mouseOver() {
      const mark = this.options.id
      if (!mark || inspected.has(mark)) return
      inspected.add(mark)
      captureProjectEvent("project_chart_inspected", { chart, mark })
    },
  }
  const mount = figure.querySelector<HTMLElement>("[data-options]")!
  const options: Highcharts.Options = JSON.parse(mount.dataset.options!)
  // a chart only shows data, so clicks stop here and Highcharts' click actions, such as hiding a series from the legend, never run
  mount.addEventListener("click", (event) => event.stopPropagation(), { capture: true })
  mount.setAttribute("aria-hidden", "true")
  Highcharts.chart(mount, Highcharts.merge(options, { plotOptions: { series: { point: { events } } } }))
}
