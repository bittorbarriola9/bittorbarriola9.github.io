import type { APIRoute, GetStaticPaths } from 'astro'
import { withBase } from '@terrazzo/ui'
import { buildCv, LANGS, type Lang } from '../lib/cv/model.ts'
import { CV_ACCENT } from '../lib/theme.ts'
import { loadCvPhoto } from '../lib/cv/photo.ts'
import { renderCv } from '../lib/cv/render.ts'

export const getStaticPaths = (() =>
  LANGS.map((lang) => ({ params: { lang } }))) satisfies GetStaticPaths

export const GET: APIRoute = async ({ params, site }) => {
  const cv = buildCv(params.lang as Lang, {
    phone: import.meta.env.CV_PHONE,
    location: import.meta.env.CV_LOCATION,
    siteUrl: site && new URL(withBase('/'), site).href,
  })
  return new Response(
    await renderCv(cv, { photo: await loadCvPhoto(), accent: CV_ACCENT }),
    {
      headers: { 'Content-Type': 'application/pdf' },
    },
  )
}
