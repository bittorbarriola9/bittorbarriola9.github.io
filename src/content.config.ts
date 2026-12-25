import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'
import { SITE } from './config.ts'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Drafts show in the dev server only. */
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    author: z.string().default(SITE.author),
    /** Image path or URL; replaces the generated share image and card cover. */
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    /** Posts with the same `slug` are grouped and linked as one series. */
    series: z
      .object({
        slug: z.string(),
        title: z.string(),
        part: z.number().int().positive(),
        description: z.string().optional(),
      })
      .optional(),
  }),
})

const lab = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Drafts show in the dev server only. */
    draft: z.boolean().default(false),
    /** Decides the filter chip and the card label. Add new kinds here. */
    kind: z.enum(['recipe', 'build', 'app', 'other']).default('other'),
    /** Recipes only: where it goes in a meal. Defaults to "other". */
    category: z.enum(['starter', 'main', 'dessert', 'other']).optional(),
    tags: z.array(z.string()).default([]),
    /** Image path or URL; used on the card and as the share image. */
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    /** Recipes only. Free text, e.g. "45 min", "4 people", "Easy". */
    time: z.string().optional(),
    servings: z.string().optional(),
    difficulty: z.string().optional(),
  }),
})

export const collections = { blog, lab }
