export const imageSizesMiB = {
  "2024–25": { kernel: 8.86, rootfs: 5196, image: 5712 },
  "2025–26": { kernel: 10.36, rootfs: 9.65, image: 20.08 },
  "2026–27": { kernel: 4.49, rootfs: 13.3, image: 17.86 },
}

export type Year = keyof typeof imageSizesMiB

/** The SK-AM64B's OSPI NOR flash chip (S28HS512T). */
export const flashMiB = 64

export function formatMiB(size: number) {
  const digits = size >= 100 || Number.isInteger(size) ? 0 : 2
  return size.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

export const mib = (size: number) => `${formatMiB(size)} MiB`

export function share(part: number, whole: number) {
  const percent = (part / whole) * 100
  return `${percent < 1 ? percent.toFixed(1) : Math.round(percent)}%`
}

export function change(before: number, after: number, since: Year) {
  const ratio = (after - before) / before
  return `${Math.round(Math.abs(ratio) * 100)}% ${ratio < 0 ? "smaller" : "larger"} than in ${since}`
}

export const markId = (year: Year, part: string) => `${year.replace("–", "-")}-${part}`
