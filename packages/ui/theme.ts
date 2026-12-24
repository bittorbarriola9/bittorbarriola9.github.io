/**
 * Reads the color tokens from `styles.css` so build-time code (share images,
 * web manifest) uses the same colors as the site. Pass the file's text, e.g.
 * `import css from '@terrazzo/ui/styles.css?raw'`.
 */

export type ThemeMode = 'light' | 'dark'

/** Token name (without `--`) → HSL channels, e.g. `{ primary: '22 74% 48%' }`. */
export type ThemeTokens = Record<string, string>

const BLOCKS: Record<ThemeMode, RegExp> = {
  light: /:root\s*\{([^}]*)\}/,
  dark: /\.dark\s*\{([^}]*)\}/,
}

export function themeTokens(css: string, mode: ThemeMode): ThemeTokens {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '')
  // Dark inherits whatever it does not override (radius, for instance).
  const base = mode === 'dark' ? parseBlock(source, 'light') : {}
  return { ...base, ...parseBlock(source, mode) }
}

function parseBlock(source: string, mode: ThemeMode): ThemeTokens {
  const body = BLOCKS[mode].exec(source)?.[1]
  if (!body) throw new Error(`No ${mode} color tokens found in styles.css`)
  const tokens: ThemeTokens = {}
  for (const [, name, value] of body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
    tokens[name] = value.trim()
  }
  return tokens
}

function channels(value: string): [number, number, number] {
  const match = /^(-?[\d.]+)(?:deg)?\s+([\d.]+)%\s+([\d.]+)%$/.exec(
    value.trim(),
  )
  if (!match) throw new Error(`Not an HSL channel triplet: "${value}"`)
  return [Number(match[1]), Number(match[2]), Number(match[3])]
}

/** `22 74% 48%` → `hsl(22, 74%, 48%)`. */
export function hslCss(value: string): string {
  const [h, s, l] = channels(value)
  return `hsl(${h}, ${s}%, ${l}%)`
}

/** `22 74% 48%` → `#d56220`; for places that only accept hex (manifest). */
export function hslToHex(value: string): string {
  const [h, s, l] = channels(value)
  const sat = s / 100
  const light = l / 100
  const a = sat * Math.min(light, 1 - light)
  const channel = (n: number) => {
    const k = (n + h / 30) % 12
    const v = light - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
    return Math.round(v * 255)
      .toString(16)
      .padStart(2, '0')
  }
  return `#${channel(0)}${channel(8)}${channel(4)}`
}
