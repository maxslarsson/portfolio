import Highcharts from "highcharts/esm/highcharts.js"
import "highcharts/esm/modules/accessibility.js"
import { captureProjectEvent } from "@/lib/analytics"
import { theme } from "./theme.ts"

Highcharts.setOptions(theme)

/** What a chart component renders as JSON in its mount's `data-chart` attribute. */
export interface ChartData {
  /** Sent as `chart` in the `project_chart_inspected` event. */
  chart: string
  options: Highcharts.Options
}

/** Draws each chart whose mount a chart component marked with `data-${kind}`. */
export function drawCharts(kind: "bar-chart" | "flick-pipeline") {
  // the selector only matches mounts that have data-chart, so the type can promise it
  for (const mount of document.querySelectorAll<HTMLElement & { dataset: { chart: string } }>(`[data-chart][data-${kind}]`)) {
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
    // a series from the legend, never run. Screen readers don't get the legend as buttons either
    mount.addEventListener("click", (event) => event.stopPropagation(), { capture: true })
    Highcharts.chart(
      mount,
      Highcharts.merge(options, {
        legend: { accessibility: { enabled: false } },
        plotOptions: { series: { point: { events } } },
      }),
    )
  }
}
