import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      intro: z.string(),
      order: z.number().int().positive(),
      date: z.coerce.date(),
      thumbnail: image().optional(),
      tags: z.array(z.string()),
      draft: z.boolean().default(false),
      demoUrl: z.url().optional(),
      demoLabel: z.string().optional(),
      repoUrl: z.url().optional(),
    }),
})

export const collections = { projects }
