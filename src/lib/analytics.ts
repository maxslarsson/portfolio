import posthog from "posthog-js"

type NoProperties = Record<string, never>

interface ProjectEvents {
  project_demo_clicked: NoProperties
  project_repository_clicked: NoProperties
  project_section_jumped: { section_id: string }
  project_section_viewed: { section_id: string }
  project_video_toggled: { action: "play" | "pause" }
  project_chart_inspected: { chart: string; mark: string }
}

export type ProjectEvent = keyof ProjectEvents

export function captureProjectEvent<E extends ProjectEvent>(event: E, properties: ProjectEvents[E]) {
  const projectId = document.querySelector<HTMLElement>("[data-project-id]")?.dataset.projectId
  posthog.capture(event, { project_id: projectId, ...properties })
}

const SECTION_VIEW_DWELL_MS = 1000

export function sectionViewTracker() {
  const viewed = new Set<string>()
  let active: string | undefined
  let timer: ReturnType<typeof setTimeout> | undefined

  const restart = () => {
    clearTimeout(timer)
    const id = active
    if (id === undefined || viewed.has(id) || document.hidden) return
    timer = setTimeout(() => {
      viewed.add(id)
      captureProjectEvent("project_section_viewed", { section_id: id })
    }, SECTION_VIEW_DWELL_MS)
  }

  document.addEventListener("visibilitychange", restart)
  return (id: string | undefined) => {
    active = id
    restart()
  }
}
