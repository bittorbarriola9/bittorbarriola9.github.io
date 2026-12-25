/** Share images for every page, rendered at build time: /og/{path}.png */
import type { APIRoute, GetStaticPaths } from 'astro'
import { getCollection } from 'astro:content'
import { getAllTags, isListedPost, toBlogPostSummary } from '@terrazzo/blog'
import { renderOgPng, type OgImage } from '@terrazzo/seo'
import { PAGES, SITE } from '../../config.ts'
import { OG_COLORS } from '../../lib/theme.ts'

export const getStaticPaths = (async () => {
  const page = (path: string, title: string, description: string): OgImage => ({
    path,
    title,
    description,
    eyebrow: SITE.title,
  })

  const images: OgImage[] = [
    page('home', SITE.title, SITE.description),
    ...Object.entries(PAGES).map(([path, { title, description }]) =>
      page(path, title, description),
    ),
    page('404', 'Page not found', 'This page does not exist.'),
  ]

  const posts = await getCollection('blog', isListedPost)
  for (const post of posts) {
    images.push({
      path: `blog/${post.id}`,
      title: post.data.title,
      description: post.data.description,
      eyebrow: post.data.series?.title ?? PAGES.blog.title,
    })
  }
  const labEntries = await getCollection('lab', isListedPost)
  for (const entry of labEntries) {
    images.push({
      path: `lab/${entry.id}`,
      title: entry.data.title,
      description: entry.data.description,
      eyebrow: PAGES.lab.title,
    })
  }
  for (const { tag, slug } of getAllTags(posts.map(toBlogPostSummary))) {
    images.push({
      path: `blog/tags/${slug}`,
      title: tag,
      description: `Posts about ${tag}`,
      eyebrow: 'Topic',
    })
  }

  return images.map((image) => ({
    params: { path: image.path },
    props: { image },
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute = async ({ props, site }) => {
  const png = await renderOgPng(props.image as OgImage, {
    monogram: SITE.ogMonogram,
    host: site?.host ?? '',
    colors: OG_COLORS,
  })
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  })
}
