import { flashPartition, imageParts, stockImage } from "./fill-station-charts.ts"
import type { ChartOptions } from "./theme.ts"

/** The charts an MDX page places with `<Chart name="<name>" caption="…" />`. */
export const charts = {
  "fill-station-image": imageParts,
  "fill-station-stock": stockImage,
  "fill-station-flash": flashPartition,
} satisfies Record<string, () => ChartOptions>

export type ChartName = keyof typeof charts
