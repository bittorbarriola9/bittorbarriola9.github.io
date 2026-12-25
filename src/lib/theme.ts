/**
 * Site colors for build-time code, read from packages/ui/styles.css so there
 * is a single place to change them.
 */
import css from '../../packages/ui/styles.css?raw'
import { hslCss, hslToHex, themeTokens } from '@terrazzo/ui'

const light = themeTokens(css, 'light')

/** Colors for the generated share images (light theme). */
export const OG_COLORS = {
  background: hslCss(light.background),
  foreground: hslCss(light.foreground),
  muted: hslCss(light['muted-foreground']),
  primary: hslCss(light.primary),
  border: hslCss(light.border),
  card: hslCss(light.card),
}

/** Colors for the web manifest, which only accepts hex. */
export const MANIFEST_COLORS = {
  theme: hslToHex(light.primary),
  background: hslToHex(light.background),
}

/** Accent for the generated CV PDFs (hex, as PDF drawing needs). */
export const CV_ACCENT = hslToHex(light.primary)
