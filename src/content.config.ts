import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const publicPath = z.string().startsWith("/")
const caption = z.string().optional()

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: ({ image }) => {
    const hero = z.discriminatedUnion("type", [
      z.object({
        type: z.literal("video"),
        src: publicPath,
        poster: image(),
        alt: z.string(),
        caption,
      }),
      z.object({
        type: z.literal("image"),
        src: image(),
        alt: z.string(),
        caption,
      }),
    ])

    return z.object({
      title: z.string(),
      seoTitle: z.string().optional(),
      summary: z.string(),
      seoDescription: z.string().optional(),
      intro: z.string(),
      order: z.number().int().positive(),
      date: z.coerce.date(),
      thumbnail: image().optional(),
      tags: z.array(z.string()),
      draft: z.boolean().default(false),
      hero: hero.optional(),
      demoUrl: z.url().optional(),
      demoLabel: z.string().optional(),
      repoUrl: z.url().optional(),
    })
  },
})

export const collections = { projects }
