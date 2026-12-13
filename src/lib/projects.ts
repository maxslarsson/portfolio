import { getCollection, type CollectionEntry } from "astro:content"

export async function getProjects() {
  const projects = await getCollection("projects", ({ data }) => !data.draft)
  const byOrder = new Map<number, string>()
  for (const { id, data } of projects) {
    const clash = byOrder.get(data.order)
    if (clash) throw new Error(`Projects "${clash}" and "${id}" both have order ${data.order}`)
    byOrder.set(data.order, id)
  }
  return projects.sort((a, b) => a.data.order - b.data.order)
}

export type ProjectData = CollectionEntry<"projects">["data"]

export interface ProjectAction {
  href: string
  label: string
  event: "project_demo_clicked" | "project_repository_clicked"
  variant: "primary" | "outline"
}

export function projectActions({ demoUrl, demoLabel, repoUrl }: ProjectData): ProjectAction[] {
  const actions: ProjectAction[] = []
  if (demoUrl) {
    actions.push({
      href: demoUrl,
      label: demoLabel ?? "Open the live site",
      event: "project_demo_clicked",
      variant: "primary",
    })
  }
  if (repoUrl) {
    actions.push({
      href: repoUrl,
      label: "View the source on GitHub",
      event: "project_repository_clicked",
      variant: "outline",
    })
  }
  return actions
}
