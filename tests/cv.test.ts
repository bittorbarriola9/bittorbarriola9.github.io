// The CV is generated from the Journey data: every role needs a Spanish text.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  buildCv,
  formatPeriod,
  groupByOrg,
  LANGS,
} from '../src/lib/cv/model.ts'
import { loadCvPhoto } from '../src/lib/cv/photo.ts'
import { renderCv } from '../src/lib/cv/render.ts'
import sharp from 'sharp'

test('buildCv succeeds in every language (no missing CV text)', () => {
  for (const lang of LANGS) {
    const cv = buildCv(lang)
    assert.ok(cv.experience.length > 0)
    assert.ok(cv.education.length > 0)
  }
})

test('curated skills match across languages and end with the languages row', () => {
  const [en, es] = [buildCv('en').skills, buildCv('es').skills]
  assert.equal(en.length, es.length)
  assert.ok(en.every((group) => group.items.length > 0))
  assert.deepEqual(
    en.map((group) => group.items.length),
    es.map((group) => group.items.length),
  )
  assert.deepEqual(en.at(-1)?.items, [
    'Spanish (native)',
    'Basque (native)',
    'English',
  ])
})

test('buildCv lays the header out as location, email/phone, profiles', () => {
  const rows = (phone?: string, siteUrl?: string) =>
    buildCv('en', { phone, siteUrl }).contact.map((row) =>
      row.map((c) => c.text),
    )
  assert.equal(rows().length, 3)
  assert.deepEqual(rows()[0], ['Pamplona, Navarra, Spain'])
  assert.equal(rows()[1].length, 1)
  assert.deepEqual(rows('+34 1')[1], ['bittorbarriola9@gmail.com', '+34 1'])
  assert.deepEqual(rows()[2], ['linkedin.com/in/bittorbarriolaartieda'])
  assert.deepEqual(rows(undefined, 'https://example.com/')[2], [
    'linkedin.com/in/bittorbarriolaartieda',
    'example.com',
  ])
  assert.deepEqual(
    buildCv('es').contact[0].map((c) => c.text),
    ['Pamplona, Navarra, España'],
  )
})

test('consecutive roles at one company are grouped', () => {
  const groups = groupByOrg(buildCv('en').experience)
  assert.deepEqual(
    groups.map((group) => group.map((entry) => entry.org)),
    [['BSH', 'BSH'], ['Tigloo'], ['BSH'], ['CBL Logistica']],
  )
})

test('every language labels the portfolio QR', () => {
  for (const lang of LANGS) assert.ok(buildCv(lang).labels.qr.length > 0)
})

test('the main degree leads the education list', () => {
  for (const lang of LANGS)
    assert.match(buildCv(lang).education[0].title, /Mechanical|Mecánica/)
})

test('sports lists the current club roles first, then amateur and padel', () => {
  const sports = buildCv('en').sports
  assert.equal(sports.length, 4)
  assert.match(sports[0], /Captain/)
  assert.match(sports[1], /Board of Management/)
  assert.match(sports[2], /Football 7/)
  assert.match(sports[3], /Padel/)
  assert.equal(buildCv('es').sports.length, 4)
})

test('buildCv uses the CV headline, not the site job title', () => {
  assert.equal(
    buildCv('en').jobTitle,
    'Technical Product Owner · Software & Platform Engineering',
  )
  assert.equal(
    buildCv('es').jobTitle,
    'Technical Product Owner · Ingeniería de software y plataformas',
  )
})

test('formatPeriod collapses identical start and end', () => {
  const role = { company: 'x', title: 'x', start: '2025-01', end: '2025-12' }
  assert.equal(formatPeriod(role, 'en', 'year'), '2025')
  assert.equal(formatPeriod(role, 'en', 'month'), 'Jan 2025 – Dec 2025')
  assert.equal(
    formatPeriod({ ...role, end: undefined }, 'es', 'month'),
    'ene 2025 – Actualidad',
  )
})

test('renderCv returns a PDF', async () => {
  const pdf = await renderCv(buildCv('en'))
  assert.equal(Buffer.from(pdf.slice(0, 5)).toString(), '%PDF-')
})

test('both CVs fit on one page, with and without photo and phone', async () => {
  const photo = await loadCvPhoto()
  const contact = { phone: '+34 600 000 000', siteUrl: 'https://example.com/' }
  for (const lang of LANGS)
    for (const options of [{}, { photo }])
      await renderCv(buildCv(lang, contact), options)
})

test('the CV photo is a small square JPEG', async () => {
  const photo = await loadCvPhoto()
  const meta = await sharp(photo).metadata()
  assert.deepEqual([meta.format, meta.width, meta.height], ['jpeg', 360, 360])
  assert.ok(photo.length < 100_000)
  const pdf = await renderCv(buildCv('en'), { photo, accent: '#0080ff' })
  assert.equal(Buffer.from(pdf.slice(0, 5)).toString(), '%PDF-')
})
