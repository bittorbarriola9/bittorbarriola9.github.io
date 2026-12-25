/**
 * Photos for a blog post or Lab entry, picked up by convention (build time
 * only). Blog posts use public/images/blogs/, Lab entries public/images/lab/:
 *
 *   public/images/blogs/<post-file>/<post-file>-000.jpg  → cover (heroImage)
 *   …-001, -002, …  → inline, one per <PhotoSlot n={…} /> in the post
 *   …-001-1, -001-2 → several photos shown together in the same slot
 *   any other number → end-of-post carousel, in order
 */
import { readdirSync } from 'node:fs'
import { basename, extname, join } from 'node:path'
import type { CollectionEntry } from 'astro:content'
import sharp from 'sharp'
import { toBlogPostSummary, type BlogPostSummary } from '@terrazzo/blog'

type BlogEntry = CollectionEntry<'blog'>
type PhotoEntry = BlogEntry | CollectionEntry<'lab'>
type PhotoSource = 'blogs' | 'lab'

export interface PostPhotos {
  hero?: string
  /** Numbered photos (with their -1, -2… variants, in order) by number. */
  byNumber: Record<number, string[]>
  /** Numbers not used by any <PhotoSlot>, excluding the cover. */
  carousel: string[]
}

const IMAGE = /\.(avif|gif|jpe?g|png|webp)$/i

export function getPostPhotos(
  entry: PhotoEntry,
  source: PhotoSource = 'blogs',
): PostPhotos {
  const folder = entry.filePath
    ? basename(entry.filePath, extname(entry.filePath))
    : entry.id
  const pattern = new RegExp(`^${folder}-(\\d{3})(?:-(\\d+))?\\.`, 'i')

  let files: string[] = []
  try {
    files = readdirSync(join(process.cwd(), 'public/images', source, folder))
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
        src: `/images/${source}/${folder}/${file}`,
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

const dimensionCache = new Map<
  string,
  { width: number; height: number } | undefined
>()

/** Read image pixel dimensions at build time, accounting for EXIF orientation. */
export async function getPhotoDimensions(
  src: string,
): Promise<{ width: number; height: number } | undefined> {
  if (dimensionCache.has(src)) return dimensionCache.get(src)
  if (!src.startsWith('/')) return undefined

  const filePath = join(process.cwd(), 'public', src.replace(/^\/+/, ''))
  try {
    const meta = await sharp(filePath).metadata()
    if (!meta.width || !meta.height) {
      dimensionCache.set(src, undefined)
      return undefined
    }
    const swapped = (meta.orientation ?? 1) >= 5
    const dims = swapped
      ? { width: meta.height, height: meta.width }
      : { width: meta.width, height: meta.height }
    dimensionCache.set(src, dims)
    return dims
  } catch {
    dimensionCache.set(src, undefined)
    return undefined
  }
}
