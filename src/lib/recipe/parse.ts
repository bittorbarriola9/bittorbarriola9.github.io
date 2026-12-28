/**
 * Turns the raw MDX body of a recipe into plain blocks the PDF can draw.
 * It understands what the recipe template uses: <Lang code="…"> sections,
 * `##` headings, bullet and numbered lists, paragraphs, <PhotoSlot> and
 * <Columns>/<Column>. Any other component tag is skipped.
 */

export type RecipeColumn = {
  blocks: RecipeBlock[]
  /** Width in equal-column units, like `span` on <Column>. */
  span: number
  align: 'start' | 'center' | 'end'
  sticky: boolean
}

export type RecipeBlock =
  | { type: 'heading'; text: string; level: number }
  | { type: 'paragraph'; text: string }
  | { type: 'bullets'; items: string[] }
  /** `start` keeps numbering going when a photo splits the list. */
  | { type: 'steps'; items: string[]; start: number }
  | { type: 'photo'; n: number; caption?: string }
  | { type: 'columns'; columns: RecipeColumn[] }

export type RecipeSection = { lang: string; blocks: RecipeBlock[] }

export type Inline = {
  text: string
  bold?: boolean
  italic?: boolean
  href?: string
}

const LANG_BLOCK = /<Lang\s+code=["'](\w+)["']\s*>([\s\S]*?)<\/Lang>/g
const PHOTO_SLOT = /<PhotoSlot\b[^>]*?\bn=\{(\d+)\}[^>]*?\/>/g
const PHOTO_MARK = /^@@photo\|(\d+)\|(.*)@@$/
const COLUMNS_BLOCK = /<Columns\b[^>]*>([\s\S]*?)<\/Columns>/g
// `\b` keeps this from matching <Columns>.
const COLUMN_BLOCK = /<Column\b([^>]*)>([\s\S]*?)<\/Column>/g
const COLUMNS_MARK = /^@@columns\|(\d+)@@$/
const JSX_LINE = /^(<\/?[A-Za-z][\w.]*(\s[^>]*)?\/?>|\{\/\*.*\*\/\})$/
const BULLET = /^[-*+]\s+(.+)$/
const NUMBERED = /^(\d+)[.)]\s+(.+)$/
const EMPTY_MARKER = /^([-*+]|\d+[.)])$/

/** One section per `<Lang>`; a body without any becomes a single English one. */
export function parseRecipeBody(body: string): RecipeSection[] {
  const source = body.replace(/^(import|export)\s.*$/gm, '')
  const sections = [...source.matchAll(LANG_BLOCK)].map((match) => ({
    lang: match[1],
    blocks: parseBlocks(match[2]),
  }))
  return sections.length > 0
    ? sections
    : [{ lang: 'en', blocks: parseBlocks(source) }]
}

export function recipeLangs(body: string): string[] {
  return parseRecipeBody(body).map((section) => section.lang)
}

function parseColumn(props: string, body: string): RecipeColumn {
  const span = Number(props.match(/\bspan=\{?["']?(\d+)/)?.[1] ?? 1)
  const align = props.match(/\balign=["'](start|center|end)["']/)?.[1]
  return {
    blocks: parseBlocks(body),
    span: span >= 1 ? span : 1,
    align: (align as RecipeColumn['align'] | undefined) ?? 'center',
    sticky: /\bsticky\b/.test(props),
  }
}

function parseBlocks(text: string): RecipeBlock[] {
  const columnSets: RecipeColumn[][] = []
  const withColumns = text.replace(COLUMNS_BLOCK, (_, inner: string) => {
    const columns = [...inner.matchAll(COLUMN_BLOCK)].map((m) =>
      parseColumn(m[1], m[2]),
    )
    columnSets.push(columns)
    return `\n@@columns|${columnSets.length - 1}@@\n`
  })

  const marked = withColumns.replace(PHOTO_SLOT, (tag, n: string) => {
    const caption = tag.match(/\bcaption=(?:"([^"]*)"|'([^']*)')/)
    return `\n@@photo|${n}|${caption?.[1] ?? caption?.[2] ?? ''}@@\n`
  })

  const blocks: RecipeBlock[] = []
  let paragraph: string[] = []
  type ListState = { kind: 'bullets' | 'steps'; items: string[]; start: number }
  let list = null as ListState | null
  let stepsInSection = 0

  const flushParagraph = () => {
    const joined = paragraph.join(' ').trim()
    paragraph = []
    if (joined && !EMPTY_MARKER.test(joined))
      blocks.push({ type: 'paragraph', text: joined })
  }
  const flushList = () => {
    if (list && list.items.length > 0) {
      if (list.kind === 'steps') {
        blocks.push({ type: 'steps', items: list.items, start: list.start })
        stepsInSection += list.items.length
      } else blocks.push({ type: 'bullets', items: list.items })
    }
    list = null
  }
  const addItem = (kind: 'bullets' | 'steps', item: string, number = 1) => {
    flushParagraph()
    if (list && list.kind !== kind) flushList()
    list ??= {
      kind,
      items: [],
      start: stepsInSection > 0 ? stepsInSection + 1 : number,
    }
    list.items.push(item.trim())
  }

  for (const raw of marked.split('\n')) {
    const line = raw.trimEnd()
    const trimmed = line.trim()

    if (!trimmed) {
      flushParagraph()
      continue
    }
    const columnsMark = trimmed.match(COLUMNS_MARK)
    if (columnsMark) {
      flushParagraph()
      flushList()
      blocks.push({
        type: 'columns',
        columns: columnSets[Number(columnsMark[1])],
      })
      continue
    }
    const photo = trimmed.match(PHOTO_MARK)
    if (photo) {
      flushParagraph()
      flushList()
      blocks.push({
        type: 'photo',
        n: Number(photo[1]),
        caption: photo[2] || undefined,
      })
      continue
    }
    if (JSX_LINE.test(trimmed)) continue

    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/)
    if (heading) {
      flushParagraph()
      flushList()
      stepsInSection = 0
      blocks.push({
        type: 'heading',
        text: heading[2].trim(),
        level: heading[1].length,
      })
      continue
    }
    const bullet = trimmed.match(BULLET)
    if (bullet) {
      addItem('bullets', bullet[1])
      continue
    }
    const numbered = trimmed.match(NUMBERED)
    if (numbered) {
      addItem('steps', numbered[2], Number(numbered[1]))
      continue
    }
    if (EMPTY_MARKER.test(trimmed)) continue

    if (list && /^\s{2,}/.test(line)) {
      list.items[list.items.length - 1] += ` ${trimmed}`
      continue
    }
    flushList()
    paragraph.push(trimmed)
  }
  flushParagraph()
  flushList()
  return blocks
}

const INLINE =
  /\*\*(.+?)\*\*|\*(.+?)\*|(?<!\w)_(.+?)_(?!\w)|`(.+?)`|\[(.+?)\]\((.+?)\)/g

/** Bold, italic, code and links; everything else stays plain text. */
export function parseInline(text: string): Inline[] {
  const out: Inline[] = []
  let last = 0
  for (const match of text.matchAll(INLINE)) {
    if (match.index > last) out.push({ text: text.slice(last, match.index) })
    if (match[1] !== undefined) out.push({ text: match[1], bold: true })
    else if (match[2] !== undefined) out.push({ text: match[2], italic: true })
    else if (match[3] !== undefined) out.push({ text: match[3], italic: true })
    else if (match[4] !== undefined) out.push({ text: match[4] })
    else out.push({ text: match[5], href: match[6] })
    last = match.index + match[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out.filter((part) => part.text)
}

const REPLACEMENTS: Record<string, string> = {
  '→': '->',
  '←': '<-',
  '≈': '~',
  '≤': '<=',
  '≥': '>=',
  '✓': 'v',
  '−': '-',
  '\u00a0': ' ',
  '\u202f': ' ',
}
const WIN_ANSI_EXTRA = new Set(
  [...'€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ'].map((char) => char.codePointAt(0)),
)

/**
 * The PDF uses the built-in Helvetica, which only covers Latin-1 plus a few
 * typographic marks (accents, ñ, ¿, ½, º all fine). Emoji and other symbols
 * are mapped when there is an obvious stand-in and dropped otherwise.
 */
export function pdfSafe(text: string): string {
  let out = ''
  for (const char of text) {
    const code = char.codePointAt(0)!
    if (REPLACEMENTS[char] !== undefined) out += REPLACEMENTS[char]
    else if (code >= 32 && code <= 255 && code !== 127) out += char
    else if (code === 10 || WIN_ANSI_EXTRA.has(code)) out += char
  }
  return out.replace(/ {2,}/g, ' ')
}
