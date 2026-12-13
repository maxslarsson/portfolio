import { flashPartition, imageParts, stockImage } from "./fill-station-charts.ts"
import type { ChartOptions } from "./theme.ts"

/** The charts markdown places with `![caption](chart:<name>)`. */
export const charts: Record<string, () => ChartOptions> = {
  "fill-station-image": imageParts,
  "fill-station-stock": stockImage,
  "fill-station-flash": flashPartition,
}
