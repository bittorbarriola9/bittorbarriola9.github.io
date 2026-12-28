import { withBase } from '@terrazzo/ui'
import type { CollectionEntry } from 'astro:content'
import { LAB_CATEGORIES, SITE } from '../../config.ts'
import { getPostPhotos } from '../postPhotos.ts'
import { parseRecipeBody, type RecipeBlock } from './parse.ts'
import { loadChefMemoji, loadRecipePhoto, type PdfPhoto } from './photo.ts'
import type { RecipeDoc } from './render.ts'

export const RECIPE_LANGS = ['en', 'es'] as const
export type RecipeLang = (typeof RECIPE_LANGS)[number]

const TEXT: Record<
  RecipeLang,
  {
    time: string
    serves: string
    level: string
    online: string
    categories: Record<string, string>
  }
> = {
  en: {
    time: 'Time',
    serves: 'Serves',
    level: 'Level',
    online: 'See it online',
    categories: {
      starter: 'Starter',
      main: 'Main',
      dessert: 'Dessert',
      other: 'Other',
    },
  },
  es: {
    time: 'Tiempo',
    serves: 'Raciones',
    level: 'Nivel',
    online: 'Ver online',
    categories: {
      starter: 'Entrante',
      main: 'Principal',
      dessert: 'Postre',
      other: 'Otros',
    },
  },
}

/** Document title of a recipe PDF: "<title> - Bittor Barriola". */
export function recipePdfTitle(entry: CollectionEntry<'lab'>): string {
  return `${entry.data.title} - Bittor Barriola`
}

/** `recipePdfTitle` as a file name, without characters systems reject. */
export function recipePdfFileName(entry: CollectionEntry<'lab'>): string {
  const safe = recipePdfTitle(entry)
    .replace(/[\\/:*?"<>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return `${safe}.pdf`
}

/** Languages a recipe has a `<Lang>` section for (others are not generated). */
export function recipePdfLangs(entry: CollectionEntry<'lab'>): RecipeLang[] {
  if (entry.data.kind !== 'recipe') return []
  const found = parseRecipeBody(entry.body ?? '').map((s) => s.lang)
  return RECIPE_LANGS.filter((lang) => found.includes(lang))
}

/** Every <PhotoSlot> number, including those inside <Columns>. */
function photoNumbers(blocks: RecipeBlock[]): number[] {
  return blocks.flatMap((block) =>
    block.type === 'photo'
      ? [block.n]
      : block.type === 'columns'
        ? block.columns.flatMap((column) => photoNumbers(column.blocks))
        : [],
  )
}

export async function buildRecipeDoc(
  entry: CollectionEntry<'lab'>,
  lang: RecipeLang,
  site: URL,
): Promise<RecipeDoc> {
  const { data } = entry
  const text = TEXT[lang]
  const sections = parseRecipeBody(entry.body ?? '')
  const blocks: RecipeBlock[] =
    sections.find((section) => section.lang === lang)?.blocks ?? []

  const photoData = getPostPhotos(entry, 'lab')
  const used = new Set(photoNumbers(blocks))
  const photos: Record<number, PdfPhoto[]> = {}
  for (const n of used) {
    const loaded = await Promise.all(
      (photoData.byNumber[n] ?? []).map((src) => loadRecipePhoto(src)),
    )
    photos[n] = loaded.filter((photo): photo is PdfPhoto => Boolean(photo))
  }
  const heroSrc = data.heroImage ?? photoData.hero
  const hero = heroSrc ? await loadRecipePhoto(heroSrc, 1400) : undefined

  const url = new URL(withBase(`/lab/${entry.id}/`), site)
  if (lang !== 'en') url.searchParams.set('lang', lang)

  return {
    lang,
    title: data.title,
    documentTitle: recipePdfTitle(entry),
    kicker:
      text.categories[data.category ?? 'other'] ?? LAB_CATEGORIES.other.label,
    description: data.description,
    facts: [
      { label: text.time, value: data.time },
      { label: text.serves, value: data.servings },
      { label: text.level, value: data.difficulty },
    ].filter((fact): fact is { label: string; value: string } =>
      Boolean(fact.value),
    ),
    tags: data.tags,
    hero,
    chef: await loadChefMemoji(),
    blocks,
    photos,
    url: url.href,
    author: SITE.author,
    labels: { online: text.online },
  }
}
