import type { SatteriProcessorOptions } from "@astrojs/markdown-satteri"
import { charts } from "./registry.ts"

type HastPlugin = Extract<NonNullable<SatteriProcessorOptions["hastPlugins"]>[number], { name: string }>

const prefix = "chart:"

/**
 * Replaces a `chart:` image with a figure that Charts.astro draws into, captioned by the alt text.
 * Astro's markdown image pipeline leaves `chart:` sources alone: they parse as URLs on no allowed remote domain.
 */
export const chartPlugin: HastPlugin = {
  name: "charts",
  element: {
    filter: ["img"],
    visit(img, ctx) {
      const { src, alt } = img.properties
      if (typeof src !== "string" || !src.startsWith(prefix)) return
      const name = src.slice(prefix.length)
      const where = ctx.fileURL ? ` in ${ctx.fileURL.pathname}` : ""
      if (!Object.hasOwn(charts, name)) {
        throw new Error(`Unknown chart "${name}"${where}. Known charts: ${Object.keys(charts).join(", ")}`)
      }
      const paragraph = ctx.parent(img)
      if (paragraph.type !== "element" || paragraph.tagName !== "p" || paragraph.children.length !== 1) {
        throw new Error(`Chart "${name}"${where} must be alone in its paragraph`)
      }
      ctx.replaceNode(paragraph, {
        type: "element",
        tagName: "figure",
        properties: { className: ["chart"], dataChart: name },
        children: [
          // holds the chart's height, so the text below does not move when it draws
          { type: "element", tagName: "div", properties: { className: ["chart-mount"], style: `height: ${charts[name]().chart.height}px` }, children: [] },
          { type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: String(alt ?? "") }] },
        ],
      })
    },
  },
}
