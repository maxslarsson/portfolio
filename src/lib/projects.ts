import { getCollection } from "astro:content"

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
