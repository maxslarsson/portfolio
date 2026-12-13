import { captureProjectEvent } from "@/lib/analytics"

export function initSectionPills(bar: HTMLElement) {
  const row = bar.querySelector("nav")!
  const pills = [...row.querySelectorAll("a")]
  const stuckTop = parseFloat(getComputedStyle(bar).top)

  const updateStuck = () => bar.toggleAttribute("data-stuck", bar.parentElement!.getBoundingClientRect().top < stuckTop)
  const updateFades = () => {
    row.toggleAttribute("data-fade-start", row.scrollLeft > 0)
    row.toggleAttribute("data-fade-end", row.scrollLeft + row.clientWidth < row.scrollWidth - 1)
  }
  addEventListener("scroll", updateStuck, { passive: true })
  row.addEventListener("scroll", updateFades, { passive: true })
  addEventListener("resize", updateFades)
  updateStuck()
  updateFades()

  for (const pill of pills) {
    pill.addEventListener("click", () => captureProjectEvent("project_section_jumped", { section_id: pill.hash.slice(1) }))
  }

  return (id: string | undefined) => {
    for (const pill of pills) {
      const current = id !== undefined && pill.hash === `#${id}`
      pill.ariaCurrent = current ? "true" : null
      if (!current) continue
      const left = pill.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft
      row.scrollTo({ left: left - (row.clientWidth - pill.offsetWidth) / 2 })
    }
  }
}
