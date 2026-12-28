import PDFDocument from 'pdfkit'
import QRCode from 'qrcode'
import {
  parseInline,
  pdfSafe,
  type RecipeBlock,
  type RecipeColumn,
} from './parse.ts'
import type { PdfPhoto } from './photo.ts'

const INK = '#1a1a1a'
const MUTED = '#5c5c5c'
const RULE = '#d8d8d8'
const DEFAULT_ACCENT = '#007aff'

const MARGIN = 44
const FOOTER = 44
const FONT = 'Helvetica'
const BOLD = 'Helvetica-Bold'
const ITALIC = 'Helvetica-Oblique'
const BOLD_ITALIC = 'Helvetica-BoldOblique'

const BODY = 10.5
const LINE_GAP = 3
const COLUMN_GAP = 22
const HERO_H = 150
const PHOTO_MAX_H = 170
const PHOTO_MIN_H = 110
const QR = 56
const CHEF_H = 84

export type RecipeDoc = {
  lang: string
  title: string
  /** Title in the PDF metadata (viewer tab); defaults to `title`. */
  documentTitle?: string
  /** Small line under the title, e.g. "Main". */
  kicker: string
  description?: string
  facts: { label: string; value: string }[]
  tags: string[]
  hero?: PdfPhoto
  /** Memoji drawn in the bottom-left corner of every page. */
  chef?: PdfPhoto
  blocks: RecipeBlock[]
  /** Photos by <PhotoSlot> number; missing numbers are skipped. */
  photos: Record<number, PdfPhoto[]>
  url: string
  author: string
  labels: { online: string }
}

export type RecipeRenderOptions = {
  /** Hex color for headings, bullets and chips; defaults to the site blue. */
  accent?: string
}

function tint(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16)
  const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return `#${channels
    .map((v) => Math.round(v + (255 - v) * amount))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')}`
}

export function renderRecipe(
  recipe: RecipeDoc,
  { accent = DEFAULT_ACCENT }: RecipeRenderOptions = {},
): Promise<Uint8Array<ArrayBuffer>> {
  // `let`: measure() swaps in a scratch document while sizing a column.
  let doc = new PDFDocument({
    size: 'A4',
    margins: {
      top: MARGIN,
      bottom: MARGIN + FOOTER,
      left: MARGIN,
      right: MARGIN,
    },
    bufferPages: true,
    lang: recipe.lang,
    info: {
      Title: pdfSafe(recipe.documentTitle ?? recipe.title),
      Author: recipe.author,
      Subject: recipe.description ? pdfSafe(recipe.description) : undefined,
      Keywords: recipe.tags.join(', ') || undefined,
    },
  })

  const chunks: Buffer[] = []
  doc.on('data', (chunk: Buffer) => chunks.push(chunk))
  const done = new Promise<Uint8Array<ArrayBuffer>>((resolve, reject) => {
    doc.on('end', () => resolve(new Uint8Array(Buffer.concat(chunks))))
    doc.on('error', reject)
  })

  const width = doc.page.width - MARGIN * 2
  const bottom = () => doc.page.height - MARGIN - FOOTER
  const chipFill = tint(accent, 0.9)

  /** While a row of columns is drawn it was already checked to fit, so no page breaks. */
  let locked = false

  /** Starts a new page when fewer than `height` points are left. */
  const ensure = (height: number) => {
    if (!locked && doc.y + height > bottom()) doc.addPage()
  }

  /** Photos laid out in one row of equal height inside a box; returns the bottom y. */
  const photoRow = (
    photos: PdfPhoto[],
    x: number,
    y: number,
    boxWidth: number,
    maxHeight: number,
  ) => {
    const row = photos.slice(0, 3)
    const gap = 8
    const ratios = row.map((photo) => photo.width / photo.height)
    const sum = ratios.reduce((a, b) => a + b, 0)
    const height = Math.min(
      maxHeight,
      (boxWidth - gap * (row.length - 1)) / sum,
    )
    const total = height * sum + gap * (row.length - 1)
    let cx = x + (boxWidth - total) / 2
    row.forEach((photo, index) => {
      const w = height * ratios[index]
      doc.save()
      doc.roundedRect(cx, y, w, height, 6).clip()
      doc.image(photo.data, cx, y, { width: w, height })
      doc.restore()
      cx += w + gap
    })
    return y + height
  }

  /** Height a row of photos will take, to decide on a page break first. */
  const photoHeight = (
    photos: PdfPhoto[],
    boxWidth: number,
    maxHeight: number,
  ) => {
    const row = photos.slice(0, 3)
    const sum = row.reduce((acc, p) => acc + p.width / p.height, 0)
    return Math.min(maxHeight, (boxWidth - 8 * (row.length - 1)) / sum)
  }

  const rich = (
    text: string,
    x: number,
    w: number,
    size = BODY,
    color = INK,
  ) => {
    const parts = parseInline(text).map((part) => ({
      ...part,
      text: pdfSafe(part.text),
    }))
    parts.forEach((part, index) => {
      const font = part.bold
        ? part.italic
          ? BOLD_ITALIC
          : BOLD
        : part.italic
          ? ITALIC
          : FONT
      doc
        .font(font)
        .fontSize(size)
        .fillColor(part.href ? accent : color)
      const options = {
        width: w,
        lineGap: LINE_GAP,
        continued: index < parts.length - 1,
        link: part.href,
        underline: Boolean(part.href),
      }
      if (index === 0) doc.text(part.text, x, doc.y, options)
      else doc.text(part.text, options)
    })
    if (parts.length === 0) doc.text('', x, doc.y)
  }

  const heading = (label: string) => {
    ensure(70)
    doc.y += 12
    const y = doc.y
    doc
      .font(BOLD)
      .fontSize(10)
      .fillColor(accent)
      .text(pdfSafe(label).toUpperCase(), MARGIN, y, {
        width,
        characterSpacing: 1,
        lineBreak: false,
      })
    doc
      .moveTo(MARGIN, y + 15)
      .lineTo(MARGIN + width, y + 15)
      .lineWidth(0.6)
      .strokeColor(RULE)
      .stroke()
    doc.y = y + 24
  }

  /** Group title inside a section (`###`): accent text, no rule. */
  const subheading = (label: string, x = MARGIN, w = width) => {
    ensure(44)
    doc.y += 6
    doc
      .font(BOLD)
      .fontSize(10.5)
      .fillColor(INK)
      .text(pdfSafe(label), x, doc.y, { width: w })
    doc.y += 4
  }

  const bullets = (items: string[], x: number, w: number) => {
    for (const item of items) {
      ensure(30)
      const y = doc.y
      doc.circle(x + 3, y + 6, 1.8).fill(accent)
      rich(item, x + 14, w - 14)
      doc.y += 3
    }
  }

  const steps = (items: string[], start: number, x = MARGIN, w = width) => {
    items.forEach((item, index) => {
      ensure(40)
      const y = doc.y
      doc.circle(x + 8, y + 7, 8).fill(accent)
      doc
        .font(BOLD)
        .fontSize(8.5)
        .fillColor('#ffffff')
        .text(String(start + index), x, y + 4, {
          width: 16,
          align: 'center',
          lineBreak: false,
        })
      doc.y = y
      rich(item, x + 26, w - 26)
      doc.y += 6
    })
  }

  const header = () => {
    if (recipe.hero) {
      doc.save()
      doc.roundedRect(MARGIN, MARGIN, width, HERO_H, 8).clip()
      doc.image(recipe.hero.data, MARGIN, MARGIN, {
        cover: [width, HERO_H],
        align: 'center',
        valign: 'center',
      })
      doc.restore()
      doc.y = MARGIN + HERO_H + 16
    } else doc.y = MARGIN
    doc
      .font(BOLD)
      .fontSize(26)
      .fillColor(INK)
      .text(pdfSafe(recipe.title), MARGIN, doc.y, { width })
    doc
      .font(BOLD)
      .fontSize(9)
      .fillColor(accent)
      .text(pdfSafe(recipe.kicker).toUpperCase(), MARGIN, doc.y + 2, {
        width,
        characterSpacing: 1,
      })
    if (recipe.description) {
      doc.y += 6
      doc
        .font(ITALIC)
        .fontSize(11)
        .fillColor(MUTED)
        .text(pdfSafe(recipe.description), MARGIN, doc.y, { width })
    }

    if (recipe.facts.length > 0) {
      doc.y += 12
      const y = doc.y
      const gap = 8
      const boxW = Math.min(
        130,
        (width - gap * (recipe.facts.length - 1)) / recipe.facts.length,
      )
      recipe.facts.forEach(({ label, value }, index) => {
        const x = MARGIN + index * (boxW + gap)
        doc.roundedRect(x, y, boxW, 38, 6).fill(chipFill)
        doc
          .font(BOLD)
          .fontSize(7)
          .fillColor(MUTED)
          .text(pdfSafe(label).toUpperCase(), x + 10, y + 7, {
            width: boxW - 20,
            characterSpacing: 0.8,
            lineBreak: false,
          })
        doc
          .font(BOLD)
          .fontSize(11)
          .fillColor(INK)
          .text(pdfSafe(value), x + 10, y + 19, {
            width: boxW - 20,
            lineBreak: false,
            ellipsis: true,
          })
      })
      doc.y = y + 38
    }

    if (recipe.tags.length > 0) {
      doc.y += 10
      doc.font(FONT).fontSize(7.5)
      let cx = MARGIN
      let cy = doc.y
      for (const tag of recipe.tags) {
        const label = pdfSafe(tag)
        const chipW = doc.widthOfString(label) + 10
        if (cx > MARGIN && cx + chipW > MARGIN + width) {
          cx = MARGIN
          cy += 16
        }
        doc.roundedRect(cx, cy, chipW, 13, 3).fill(chipFill)
        doc
          .fillColor(INK)
          .text(label, cx + 5, cy + 3.4, { lineBreak: false, width: chipW })
        cx += chipW + 4
      }
      doc.y = cy + 13
    }
  }

  /**
   * Chef memoji in the bottom-left corner. It sits partly over the page
   * margin and is drawn as soon as a page exists, so any text that reaches it
   * stays on top and the layout never jumps to a new page for it.
   */
  // Opened once: a Buffer passed to doc.image() is embedded again each time.
  // pdfkit's typings leave openImage and pre-opened images out.
  const chefImage =
    recipe.chef &&
    (doc as unknown as { openImage: (src: Buffer) => Buffer }).openImage(
      recipe.chef.data,
    )
  const chefCorner = () => {
    if (!recipe.chef || !chefImage) return
    const w = (CHEF_H * recipe.chef.width) / recipe.chef.height
    doc.image(chefImage, 8, doc.page.height - 4 - CHEF_H, {
      width: w,
      height: CHEF_H,
    })
  }

  /** QR bottom-right with its label below, on a white pad so it always scans. */
  const qrCorner = () => {
    const labelY = doc.page.height - 24
    const qrX = doc.page.width - 22 - QR
    const qrY = labelY - 5 - QR
    doc.roundedRect(qrX - 4, qrY - 4, QR + 8, QR + 24, 4).fill('#ffffff')
    const modules = QRCode.create(recipe.url, {
      errorCorrectionLevel: 'M',
    }).modules
    const cell = QR / modules.size
    doc.fillColor(INK)
    for (let row = 0; row < modules.size; row++)
      for (let col = 0; col < modules.size; col++)
        if (modules.get(row, col))
          doc
            .rect(qrX + col * cell, qrY + row * cell, cell + 0.2, cell + 0.2)
            .fill()
    doc.link(qrX, qrY, QR, QR, recipe.url)
    doc
      .font(BOLD)
      .fontSize(7.5)
      .fillColor(accent)
      .text(pdfSafe(recipe.labels.online), qrX - 12, labelY, {
        width: QR + 24,
        align: 'center',
        lineBreak: false,
        link: recipe.url,
      })
  }

  /** On every page: accent strip, QR, and a centered footer between the corners. */
  const decoratePages = () => {
    const { start, count } = doc.bufferedPageRange()
    const footerX = 96
    const footerW = doc.page.width - footerX * 2
    for (let i = start; i < start + count; i++) {
      doc.switchToPage(i)
      doc.rect(0, 0, doc.page.width, 5).fill(accent)
      const y = doc.page.height - MARGIN - 4
      const margins = doc.page.margins
      doc.page.margins = { ...margins, bottom: 0 }
      doc
        .moveTo(footerX, y - 8)
        .lineTo(footerX + footerW, y - 8)
        .lineWidth(0.5)
        .strokeColor(RULE)
        .stroke()
      doc
        .font(FONT)
        .fontSize(8)
        .fillColor(MUTED)
        .text(
          `${pdfSafe(recipe.author)}  ·  ${recipe.url.replace(/^https?:\/\//, '')}  ·  ${i - start + 1} / ${count}`,
          footerX,
          y,
          { width: footerW, align: 'center', lineBreak: false },
        )
      qrCorner()
      doc.page.margins = margins
    }
  }

  chefCorner()
  doc.on('pageAdded', chefCorner)
  header()

  const hasContent = (blocks: RecipeBlock[]): boolean =>
    blocks.some((block) =>
      block.type === 'photo'
        ? (recipe.photos[block.n]?.length ?? 0) > 0
        : block.type === 'columns'
          ? block.columns.some((column) => hasContent(column.blocks))
          : true,
    )

  /** Height `draw` takes, measured on a scratch page so nothing is left behind. */
  const measure = (draw: () => void): number => {
    const real = doc
    doc = new PDFDocument({
      size: [real.page.width, 20000],
      margins: { top: 0, bottom: 0, left: 0, right: 0 },
    })
    const wasLocked = locked
    locked = true
    try {
      doc.y = 0
      draw()
      return doc.y
    } finally {
      doc = real
      locked = wasLocked
    }
  }

  /** A <Columns> row: equal tracks side by side, like the page. */
  const drawColumns = (all: RecipeColumn[]) => {
    const columns = all.filter((column) => hasContent(column.blocks))
    if (columns.length === 0) return
    const stack = () => {
      for (const column of columns)
        drawBlocks(column.blocks, MARGIN, width, false)
    }
    if (columns.length === 1) return stack()

    const tracks = columns.reduce((sum, column) => sum + column.span, 0)
    const track = (width - COLUMN_GAP * (tracks - 1)) / tracks
    const layout = columns.map((column) => {
      const w = track * column.span + COLUMN_GAP * (column.span - 1)
      return {
        column,
        w,
        h: measure(() => drawBlocks(column.blocks, 0, w, true)),
      }
    })
    const rowH = Math.max(...layout.map((item) => item.h))
    if (rowH > bottom() - MARGIN - 12) return stack()

    ensure(rowH + 12)
    doc.y += 6
    const top = doc.y
    let x = MARGIN
    locked = true
    for (const { column, w, h } of layout) {
      doc.y =
        top +
        (column.sticky || column.align === 'start'
          ? 0
          : column.align === 'end'
            ? rowH - h
            : (rowH - h) / 2)
      drawBlocks(column.blocks, x, w, true)
      x += w + COLUMN_GAP
    }
    locked = false
    doc.y = top + rowH + 8
  }

  /** `nested` is a block list inside a column: no page logic, fixed width. */
  const drawBlocks = (
    blocks: RecipeBlock[],
    x: number,
    w: number,
    nested: boolean,
  ) => {
    for (let index = 0; index < blocks.length; index++) {
      const block = blocks[index]
      const next = blocks[index + 1]

      if (block.type === 'heading') {
        if (nested) {
          subheading(block.text, x, w)
          continue
        }
        // The steps always start on their own page; the first page keeps the
        // header and the ingredients.
        const upcoming = blocks.slice(index + 1)
        const end = upcoming.findIndex(
          (b) => b.type === 'heading' && b.level <= 2,
        )
        const section = end === -1 ? upcoming : upcoming.slice(0, end)
        if (
          block.level <= 2 &&
          section.some((b) => b.type === 'steps') &&
          doc.y > MARGIN + 1
        )
          doc.addPage()
        if (block.level <= 2) heading(block.text)
        else subheading(block.text)
      } else if (block.type === 'paragraph') {
        ensure(30)
        rich(block.text, x, w)
        doc.y += 6
      } else if (block.type === 'bullets') {
        bullets(block.items, x, w)
        doc.y += 4
      } else if (block.type === 'steps') {
        steps(block.items, block.start, x, w)
        doc.y += 2
      } else if (block.type === 'columns') {
        if (nested) {
          for (const column of block.columns)
            drawBlocks(column.blocks, x, w, true)
        } else drawColumns(block.columns)
      } else if (block.type === 'photo') {
        const photos = recipe.photos[block.n]
        if (!photos || photos.length === 0) continue

        if (nested) {
          doc.y = photoRow(photos, x, doc.y, w, PHOTO_MAX_H)
          if (block.caption)
            doc
              .font(ITALIC)
              .fontSize(8.5)
              .fillColor(MUTED)
              .text(pdfSafe(block.caption), x, doc.y + 4, {
                width: w,
                align: 'center',
              })
          continue
        }

        if (photos.length === 1 && next?.type === 'bullets') {
          // A photo straight before a list (no <Columns>): same side-by-side.
          const colW = (width - COLUMN_GAP) / 2
          ensure(Math.min(photoHeight(photos, colW, PHOTO_MAX_H) + 20, 200))
          doc.y += 6
          const y = doc.y
          const photoBottom = photoRow(photos, MARGIN, y, colW, PHOTO_MAX_H)
          doc.y = y
          bullets(next.items, MARGIN + colW + COLUMN_GAP, colW)
          doc.y = Math.max(doc.y, photoBottom) + 8
          index++
          continue
        }

        // Shrink into the space left on the page when that is still a decent
        // size; otherwise start a new page.
        const room = bottom() - doc.y - 22
        if (room < PHOTO_MIN_H) doc.addPage()
        const maxHeight = Math.min(
          PHOTO_MAX_H,
          Math.max(PHOTO_MIN_H, bottom() - doc.y - 22),
        )
        ensure(photoHeight(photos, width, maxHeight) + 16)
        doc.y += 6
        const photoBottom = photoRow(photos, MARGIN, doc.y, width, maxHeight)
        doc.y = photoBottom
        if (block.caption)
          doc
            .font(ITALIC)
            .fontSize(8.5)
            .fillColor(MUTED)
            .text(pdfSafe(block.caption), MARGIN, doc.y + 4, {
              width,
              align: 'center',
            })
        doc.y += 10
      }
    }
  }

  drawBlocks(recipe.blocks, MARGIN, width, false)

  decoratePages()
  doc.end()
  return done
}
