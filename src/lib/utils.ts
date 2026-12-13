export function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
}

export function wordCount(markdown = "") {
  return markdown.split(/\s+/).filter(Boolean).length
}

export function readingTime(markdown = "") {
  return `${Math.max(1, Math.round(wordCount(markdown) / 200))} min read`
}
