/**
 * Photos for a blog post, picked up by convention (build time only):
 *
 *   public/images/blogs/<post-file>/<post-file>-000.jpg  → cover (heroImage)
 *   …-001, -002, …  → inline, one per <PhotoSlot n={…} /> in the post
 *   …-001-1, -001-2 → several photos shown together in the same slot
 *   any other number → end-of-post carousel, in order
 */
import { readdirSync } from 'node:fs'
import { basename, extname, join } from 'node:path'
import type { CollectionEntry } from 'astro:content'
import { toBlogPostSummary, type BlogPostSummary } from '@terrazzo/blog'

type BlogEntry = CollectionEntry<'blog'>

export interface PostPhotos {
  hero?: string
  /** Numbered photos (with their -1, -2… variants, in order) by number. */
  byNumber: Record<number, string[]>
  /** Numbers not used by any <PhotoSlot>, excluding the cover. */
  carousel: string[]
}

const IMAGE = /\.(avif|gif|jpe?g|png|webp)$/i

export function getPostPhotos(entry: BlogEntry): PostPhotos {
  const folder = entry.filePath
    ? basename(entry.filePath, extname(entry.filePath))
    : entry.id
  const pattern = new RegExp(`^${folder}-(\\d{3})(?:-(\\d+))?\\.`, 'i')

  let files: string[] = []
  try {
    files = readdirSync(join(process.cwd(), 'public/images/blogs', folder))
  } catch {
    // No folder yet: the post simply has no photos.
  }

  const found: { n: number; part: number; src: string }[] = []
  for (const file of files) {
    const match = file.match(pattern)
    if (match && IMAGE.test(file))
      found.push({
        n: Number(match[1]),
        part: Number(match[2] ?? 0),
        src: `/images/blogs/${folder}/${file}`,
      })
  }
  const byNumber: Record<number, string[]> = {}
  for (const { n, src } of found.sort((a, b) => a.n - b.n || a.part - b.part))
    (byNumber[n] ??= []).push(src)

  const inline = new Set(
    [...(entry.body ?? '').matchAll(/<PhotoSlot[^>]*\bn=\{(\d+)\}/g)].map(
      (match) => Number(match[1]),
    ),
  )
  const carousel = Object.keys(byNumber)
    .map(Number)
    .filter((n) => n !== 0 && !inline.has(n))
    .sort((a, b) => a - b)
    .flatMap((n) => byNumber[n])

  return { hero: byNumber[0]?.[0], byNumber, carousel }
}

/** `toBlogPostSummary` with the cover photo filled in from the post folder. */
export function summarizePost(entry: BlogEntry): BlogPostSummary {
  const summary = toBlogPostSummary(entry)
  return {
    ...summary,
    heroImage: summary.heroImage ?? getPostPhotos(entry).hero,
  }
}
