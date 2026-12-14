import Highcharts from "highcharts/esm/highcharts.js"
// treegraph builds on treemap, so treemap registers first
import "highcharts/esm/modules/treemap.js"
import "highcharts/esm/modules/treegraph.js"

// treegraph draws each tree level in its own group, and the accessibility module reads the first level's group as the whole series, hiding the others from screen readers
Highcharts.addEvent(Highcharts.Chart, "render", function () {
  for (const series of this.series) {
    if (!series.is("treegraph")) continue
    const [root, ...levels] = new Set(series.points.map((point) => point.graphic!.element.parentElement!))
    for (const level of levels) {
      level.setAttribute("aria-hidden", "false")
      root!.append(level)
    }
  }
})
