import type { APIRoute, GetStaticPaths } from 'astro'
import { getCollection, type CollectionEntry } from 'astro:content'
import { isListedPost } from '@terrazzo/blog'
import {
  buildRecipeDoc,
  recipePdfLangs,
  type RecipeLang,
} from '../../../../lib/recipe/build.ts'
import { renderRecipe } from '../../../../lib/recipe/render.ts'
import { CV_ACCENT } from '../../../../lib/theme.ts'

export const getStaticPaths = (async () => {
  const entries = await getCollection('lab', isListedPost)
  return entries.flatMap((entry) =>
    recipePdfLangs(entry).map((lang) => ({
      params: { slug: entry.id, lang },
      props: { entry },
    })),
  )
}) satisfies GetStaticPaths

export const GET: APIRoute = async ({ params, props, site }) => {
  const { entry } = props as { entry: CollectionEntry<'lab'> }
  const doc = await buildRecipeDoc(entry, params.lang as RecipeLang, site!)
  return new Response(await renderRecipe(doc, { accent: CV_ACCENT }), {
    headers: { 'Content-Type': 'application/pdf' },
  })
}
