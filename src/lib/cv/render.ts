import PDFDocument from 'pdfkit'
import QRCode from 'qrcode'
import { groupByOrg, type Cv, type CvEntry } from './model.ts'

const INK = '#1a1a1a'
const MUTED = '#5c5c5c'
const DEFAULT_ACCENT = '#007aff'
const RULE = '#d8d8d8'

const MARGIN = 40
const FONT = 'Helvetica'
const BOLD = 'Helvetica-Bold'
const ITALIC = 'Helvetica-Oblique'

const PHOTO = 84
const QR = 46
const LABEL_H = 8
const CHIP_H = 13
const CHIP_GAP = 3

/** A point on the timeline line; `dot` marks an actual role. */
type DotMark = { y: number; current: boolean; dot: boolean }

export type RenderOptions = {
  photo?: Buffer
  /** Hex color for headings, chips and the photo ring; defaults to the site blue. */
  accent?: string
}

/** Lightens a `#rrggbb` color toward white (`amount` 0..1). */
function tint(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16)
  const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return `#${channels
    .map((v) => Math.round(v + (255 - v) * amount))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')}`
}

export function renderCv(
  cv: Cv,
  { photo, accent = DEFAULT_ACCENT }: RenderOptions = {},
): Promise<Uint8Array<ArrayBuffer>> {
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
    lang: cv.lang,
    info: {
      Title: `${cv.name} - CV`,
      Author: cv.name,
      Subject: cv.jobTitle,
    },
  })

  const chunks: Buffer[] = []
  doc.on('data', (chunk: Buffer) => chunks.push(chunk))
  const done = new Promise<Uint8Array<ArrayBuffer>>((resolve, reject) => {
    doc.on('end', () => resolve(new Uint8Array(Buffer.concat(chunks))))
    doc.on('error', reject)
    doc.on('pageAdded', () =>
      reject(new Error(`CV (${cv.lang}) no longer fits on one page`)),
    )
  })

  const width = doc.page.width - MARGIN * 2
  const chipFill = tint(accent, 0.9)

  const header = () => {
    const textWidth = photo ? width - PHOTO - 18 : width

    if (photo) {
      const x = MARGIN + width - PHOTO
      doc.save()
      doc.circle(x + PHOTO / 2, MARGIN + PHOTO / 2, PHOTO / 2).clip()
      doc.image(photo, x, MARGIN, { width: PHOTO, height: PHOTO })
      doc.restore()
      doc
        .circle(x + PHOTO / 2, MARGIN + PHOTO / 2, PHOTO / 2)
        .lineWidth(1.5)
        .strokeColor(accent)
        .stroke()
    }

    doc
      .font(BOLD)
      .fontSize(24)
      .fillColor(INK)
      .text(cv.name, MARGIN, MARGIN, { width: textWidth })
    doc
      .font(FONT)
      .fontSize(12)
      .fillColor(accent)
      .text(cv.jobTitle, MARGIN, doc.y, { width: textWidth })
    doc.moveDown(0.5)

    doc.font(FONT).fontSize(8.5).fillColor(MUTED)
    for (const row of cv.contact) {
      const last = row.length - 1
      row.forEach((item, index) => {
        doc.text(item.text, {
          continued: index < last,
          link: item.href,
          width: textWidth,
        })
        if (index < last)
          doc.text('  ·  ', {
            continued: true,
            link: undefined,
            width: textWidth,
          })
      })
      doc.moveDown(0.15)
    }
    return Math.max(doc.y, MARGIN + PHOTO)
  }

  /** Accent label with a hairline under it; returns the y where content starts. */
  const heading = (label: string, x: number, y: number, w: number) => {
    doc
      .font(BOLD)
      .fontSize(9)
      .fillColor(accent)
      .text(label.toUpperCase(), x, y, {
        width: w,
        characterSpacing: 1,
        lineBreak: false,
      })
    const line = y + 13
    doc
      .moveTo(x, line)
      .lineTo(x + w, line)
      .lineWidth(0.6)
      .strokeColor(RULE)
      .stroke()
    return line + 6
  }

  /** Flows rounded chips inside a box; returns the y below the last row. */
  const chips = (items: string[], x: number, y: number, w: number) => {
    doc.font(FONT).fontSize(7.5)
    let cx = x
    let cy = y
    for (const item of items) {
      const chipW = doc.widthOfString(item) + 10
      if (cx > x && cx + chipW > x + w) {
        cx = x
        cy += CHIP_H + CHIP_GAP
      }
      doc.roundedRect(cx, cy, chipW, CHIP_H, 3).fill(chipFill)
      doc
        .fillColor(INK)
        .text(item, cx + 5, cy + 3.4, { lineBreak: false, width: chipW })
      cx += chipW + CHIP_GAP
    }
    return cy + CHIP_H
  }

  const skills = (x: number, y: number, w: number) => {
    const labelW = 78
    let cy = y
    for (const group of cv.skills) {
      doc
        .font(BOLD)
        .fontSize(7.5)
        .fillColor(MUTED)
        .text(group.label, x, cy + 3.4, { width: labelW, lineBreak: false })
      cy = chips(group.items, x + labelW, cy, w - labelW) + CHIP_GAP + 1
    }
    return cy
  }

  const LINE_X = MARGIN + 4
  const DATE_X = MARGIN + 16
  const DATE_W = 50
  const BODY_X = DATE_X + DATE_W + 8
  const BODY_W = MARGIN + width - BODY_X

  /** One role: dates beside it, its dot goes to `marks`. */
  const experience = (
    entry: CvEntry,
    y: number,
    marks: DotMark[],
    showOrg: boolean,
  ) => {
    doc
      .font(BOLD)
      .fontSize(9.5)
      .fillColor(INK)
      .text(entry.title, BODY_X, y, { continued: showOrg, width: BODY_W })
    if (showOrg) doc.font(FONT).fillColor(MUTED).text(`  ·  ${entry.org}`)
    const after = doc.y

    const [from, to] = entry.period.split(' – ')
    doc.font(BOLD).fontSize(8).fillColor(INK)
    doc.text(to ? `${from} –` : from, DATE_X, y + 1.2, { width: DATE_W })
    if (to)
      doc
        .font(FONT)
        .fillColor(entry.current ? accent : MUTED)
        .text(to, DATE_X, doc.y, { width: DATE_W })
    marks.push({ y: y + 5.6, current: entry.current, dot: true })

    doc.font(FONT).fontSize(8.8).fillColor(INK)
    doc.list(entry.highlights, BODY_X, after + 2, {
      width: BODY_W,
      bulletRadius: 1,
      textIndent: 8,
      bulletIndent: 2,
      lineGap: 1,
    })
    return Math.max(doc.y, y + 22) + 5
  }

  /** Several roles at one company: the name once, then each role. */
  const company = (entries: CvEntry[], y: number, marks: DotMark[]) => {
    if (entries.length === 1) return experience(entries[0], y, marks, true)
    doc
      .font(BOLD)
      .fontSize(10.5)
      .fillColor(accent)
      .text(entries[0].org, BODY_X, y, { width: BODY_W })
    marks.push({ y: y + 6, current: false, dot: false })
    let next = doc.y + 3
    for (const entry of entries) next = experience(entry, next, marks, false)
    return next
  }

  /** Vertical line through the marks; the open role is filled, past ones hollow. */
  const timeline = (marks: DotMark[]) => {
    if (marks.length === 0) return
    doc
      .moveTo(LINE_X, marks[0].y)
      .lineTo(LINE_X, marks[marks.length - 1].y)
      .lineWidth(1)
      .strokeColor(tint(accent, 0.6))
      .stroke()
    for (const mark of marks.filter((m) => m.dot)) {
      doc.circle(LINE_X, mark.y, 3.6)
      if (mark.current) doc.fillColor(accent).fill()
      else doc.lineWidth(1.2).fillAndStroke('#ffffff', accent)
    }
  }

  const education = (entries: CvEntry[], y: number) => {
    const gap = 18
    const weights = entries.map((_, index) => [1.3, 1.5, 1][index] ?? 1)
    const unit =
      (width - gap * (entries.length - 1)) /
      weights.reduce((sum, weight) => sum + weight, 0)
    let x = MARGIN
    let bottom = y
    entries.forEach((entry, index) => {
      const colW = unit * weights[index]
      doc
        .font(BOLD)
        .fontSize(9)
        .fillColor(INK)
        .text(entry.title, x, y, { width: colW })
      doc
        .font(ITALIC)
        .fontSize(8)
        .fillColor(MUTED)
        .text(entry.org, x, doc.y, { width: colW })
      doc
        .font(FONT)
        .fontSize(8)
        .fillColor(MUTED)
        .text(entry.period, x, doc.y, { width: colW })
      bottom = Math.max(bottom, doc.y)
      x += colW + gap
    })
    return bottom
  }

  /** Sports section with the portfolio QR below its rule; returns the lowest y. */
  const footer = (y: number) => {
    const textW = cv.portfolio ? width - QR - 18 : width
    const start = heading(cv.labels.sports, MARGIN, y, width)
    doc.font(FONT).fontSize(8.8).fillColor(INK)
    doc.list(cv.sports, MARGIN, start, {
      width: textW,
      bulletRadius: 1,
      textIndent: 8,
      bulletIndent: 2,
      lineGap: 1,
    })
    let low = doc.y

    if (cv.portfolio) {
      const qr = QRCode.create(cv.portfolio.url, {
        errorCorrectionLevel: 'M',
      }).modules
      const x = MARGIN + width - QR
      const top = start + LABEL_H
      const cell = QR / qr.size
      doc.fillColor(INK)
      for (let row = 0; row < qr.size; row++)
        for (let col = 0; col < qr.size; col++)
          if (qr.get(row, col))
            doc
              .rect(x + col * cell, top + row * cell, cell + 0.2, cell + 0.2)
              .fill()
      doc.link(x, top, QR, QR, cv.portfolio.url)
      doc
        .font(BOLD)
        .fontSize(7)
        .fillColor(accent)
        .text(cv.labels.qr, x + QR - 120, start - 1, {
          width: 120,
          align: 'right',
          lineBreak: false,
          link: cv.portfolio.url,
        })
      low = Math.max(low, top + QR)
    }
    return low
  }

  let y = header() + 10

  const gap = 22
  const leftW = 132
  const rightW = width - leftW - gap
  const rightX = MARGIN + leftW + gap

  const profileY = heading(cv.labels.profile, MARGIN, y, leftW)
  const skillsY = heading(cv.labels.skills, rightX, y, rightW)
  doc
    .font(FONT)
    .fontSize(9.2)
    .fillColor(INK)
    .text(cv.profile, MARGIN, profileY, { width: leftW, lineGap: 2 })
  y = Math.max(doc.y, skills(rightX, skillsY, rightW)) + 6

  y = heading(cv.labels.experience, MARGIN, y, width)
  const marks: DotMark[] = []
  for (const group of groupByOrg(cv.experience)) y = company(group, y, marks)
  timeline(marks)

  y = heading(cv.labels.education, MARGIN, y + 2, width)
  y = education(cv.education, y) + 7

  const limit = doc.page.height - MARGIN
  if (footer(y) > limit)
    throw new Error(`CV (${cv.lang}) no longer fits on one page`)

  doc.end()
  return done
}
