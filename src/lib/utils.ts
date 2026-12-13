export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10)
}

export function readingMinutes(markdown = "") {
  const words = markdown.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
