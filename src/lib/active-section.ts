/** Slack for subpixel landings and whole-pixel offsetTop, so a heading an anchor jump just landed counts as crossed. */
const SLACK_PX = 2

/** Layout position on the page, which the entrance slide's transform does not shift. */
function pageTop(element: HTMLElement) {
  let top = 0
  for (let e: Element | null = element; e instanceof HTMLElement; e = e.offsetParent) top += e.offsetTop
  return top
}

export function watchActiveSection(article: HTMLElement, onChange: (id: string | undefined) => void) {
  const sections = [article, ...article.querySelectorAll<HTMLElement>("h2[id]")]
  const root = document.documentElement
  let active: string | undefined

  const activationLine = () => scrollY + parseFloat(getComputedStyle(root).scrollPaddingTop) + SLACK_PX
  const isScrolledToEnd = () => scrollY + innerHeight >= root.scrollHeight - 1

  const update = () => {
    const line = activationLine()
    const id = (isScrolledToEnd() ? sections.at(-1) : sections.findLast((section) => pageTop(section) <= line))?.id
    if (id === active) return
    active = id
    onChange(id)
  }

  addEventListener("scroll", update, { passive: true })
  addEventListener("resize", update)
  update()
}
