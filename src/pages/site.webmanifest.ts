import type { APIRoute } from 'astro'
import { withBase } from '@terrazzo/ui'
import { SITE } from '../config.ts'
import { MANIFEST_COLORS } from '../lib/theme.ts'

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: SITE.title,
        short_name: 'bittorbarriola9',
        icons: [
          {
            src: withBase('/images/profile/logo_bb_192px.png'),
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: withBase('/images/profile/logo_bb_512px.png'),
            sizes: '512x512',
            type: 'image/png',
          },
        ],
        theme_color: MANIFEST_COLORS.theme,
        background_color: MANIFEST_COLORS.background,
        start_url: withBase('/'),
        display: 'standalone',
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  )
