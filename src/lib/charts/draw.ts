import Highcharts from "highcharts/esm/highcharts.js"
import { captureProjectEvent } from "@/lib/analytics"
import { theme } from "./theme.ts"

Highcharts.setOptions(theme)

/** What a chart component renders as JSON in its mount's `data-chart` attribute. */
export interface ChartData {
  /** Sent as `chart` in the `project_chart_inspected` event. */
  chart: string
  options: Highcharts.Options
}

/** The element a chart component renders for its chart, with the chart's `ChartData`. */
export type ChartMount = HTMLElement & { dataset: { chart: string } }

export function drawChart(mount: ChartMount) {
  const { chart, options }: ChartData = JSON.parse(mount.dataset.chart)
  const inspected = new Set<string>()
  const events: Highcharts.PointEventsOptionsObject = {
    mouseOver() {
      const mark = this.options.id
      if (!mark || inspected.has(mark)) return
      inspected.add(mark)
      captureProjectEvent("project_chart_inspected", { chart, mark })
    },
  }
  // a chart only shows data, so clicks stop here and Highcharts' click actions, such as hiding
  // a series from the legend, never run
  mount.addEventListener("click", (event) => event.stopPropagation(), { capture: true })
  // the caption and the article text say what the chart shows, so screen readers skip the drawing
  mount.setAttribute("aria-hidden", "true")
  Highcharts.chart(
    mount,
    Highcharts.merge(options, {
      plotOptions: { series: { point: { events } } },
    }),
  )
}
