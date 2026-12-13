import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { imageSizesMiB } from "./fill-station.ts"

const page = readFileSync(new URL("../../content/projects/embedded-linux.md", import.meta.url), "utf8")

function readTable(markdown: string) {
  const [header, , ...body] = markdown
    .split("\n")
    .filter((line) => line.startsWith("|"))
    .map((line) =>
      line
        .slice(1, -1)
        .split("|")
        .map((cell) => cell.trim().replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")),
    )
  return new Map(body.map(([label, ...cells]) => [label, new Map(cells.map((cell, i) => [header[i + 1], cell]))]))
}

const rowLabels = { kernel: "Kernel size", rootfs: "Root filesystem", image: "Whole image" }

test("the page's table and imageSizesMiB give the same sizes", () => {
  const table = readTable(page)
  const mib = (label: string, year: string) => Number(table.get(label)?.get(year)?.replace(/,/g, "").replace(/ MiB$/, ""))
  const fromPage = Object.fromEntries(
    Object.keys(imageSizesMiB).map((year) => [
      year,
      Object.fromEntries(Object.entries(rowLabels).map(([part, label]) => [part, mib(label, year)])),
    ]),
  )
  assert.deepEqual(fromPage, imageSizesMiB)
})
