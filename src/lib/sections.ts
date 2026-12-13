import type { MarkdownHeading } from "astro"
import { wordCount } from "@/lib/utils"

export interface Section {
  id: string
  title: string
}

export const OVERVIEW_ID = "overview"

const MIN_SECTIONS = 3
const MIN_WORDS = 500

export function sectionPills(headings: MarkdownHeading[], body = ""): Section[] {
  const h2s = headings.filter(({ depth }) => depth === 2)
  if (h2s.some(({ slug }) => slug === OVERVIEW_ID)) {
    throw new Error(`An h2 gets the id "${OVERVIEW_ID}", which the article already has. Rename the heading.`)
  }
  if (h2s.length < MIN_SECTIONS || wordCount(body) < MIN_WORDS) return []
  return [{ id: OVERVIEW_ID, title: "Overview" }, ...h2s.map(({ slug, text }) => ({ id: slug, title: text }))]
}
