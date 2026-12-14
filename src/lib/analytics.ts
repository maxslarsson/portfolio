import posthog from "posthog-js"

type NoProperties = Record<string, never>

interface ProjectEvents {
  project_demo_clicked: NoProperties
  project_repository_clicked: NoProperties
  project_section_jumped: { section_id: string }
  project_video_toggled: { action: "play" | "pause" }
  project_chart_inspected: { chart: string; mark: string }
}

export type ProjectEvent = keyof ProjectEvents

export function captureProjectEvent<E extends ProjectEvent>(event: E, properties: ProjectEvents[E]) {
  const projectId = document.querySelector<HTMLElement>("[data-project-id]")?.dataset.projectId
  posthog.capture(event, { project_id: projectId, ...properties })
}
