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
  icon: string
  event: "project_demo_clicked" | "project_repository_clicked"
  variant: "primary" | "outline"
}

const YOUTUBE_HOSTS = new Set(["youtu.be", "youtube.com", "www.youtube.com"])

export function projectActions({ demoUrl, demoLabel, repoUrl }: ProjectData): ProjectAction[] {
  const actions: ProjectAction[] = []
  if (demoUrl) {
    const youtube = YOUTUBE_HOSTS.has(new URL(demoUrl).hostname)
    actions.push({
      href: demoUrl,
      label: demoLabel ?? (youtube ? "Watch the demo on YouTube" : "Open the live site"),
      icon: youtube ? "akar-icons:youtube-fill" : "akar-icons:globe",
      event: "project_demo_clicked",
      variant: "primary",
    })
  }
  if (repoUrl) {
    const github = new URL(repoUrl).hostname === "github.com"
    actions.push({
      href: repoUrl,
      label: github ? "View the source on GitHub" : "View the source code",
      icon: github ? "akar-icons:github-fill" : "akar-icons:link-out",
      event: "project_repository_clicked",
      variant: "outline",
    })
  }
  return actions
}
