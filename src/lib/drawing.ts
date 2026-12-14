import { getProjects } from "@/lib/projects"
import { readingMinutes } from "@/lib/utils"

export const DWG_NO = "ICD-ML-1"

export const SHEETS = {
  unit: { n: 1, title: "Home", href: "/" },
  cornell: { n: 2, title: "Cornell", href: "/#cornell" },
  outside: { n: 3, title: "Outside of work", href: "/#outside-of-work" },
  harness: { n: 4, title: "Projects", href: "/projects" },
} as const

export type SheetKey = keyof typeof SHEETS

/** Sheet 3 is reached through J3 on the unit, not from the index. */
export const SHEET_INDEX: SheetKey[] = ["unit", "cornell", "harness"]

export async function getDrawingSet() {
  const projects = await getProjects()
  const plugs = projects.map((project, i) => ({
    project,
    plug: `P${i + 1}`,
    wire: `W${i + 1}`,
    sheet: SHEETS.harness.n + i + 1,
    minutes: readingMinutes(project.body),
  }))
  return { plugs, of: SHEETS.harness.n + plugs.length }
}

export type Plug = Awaited<ReturnType<typeof getDrawingSet>>["plugs"][number]
