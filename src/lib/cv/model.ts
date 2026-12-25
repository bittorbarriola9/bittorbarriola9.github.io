import type { Role } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../../config.ts'
import {
  EDUCATION,
  ROLES,
  SPORTS_CAREER,
  SPORTS_ROLES,
} from '../../data/journey.ts'
import { EN, ES, SKILLS, SPORTS_EXTRA, type RoleText } from './content.ts'

export const LANGS = ['en', 'es'] as const
export type Lang = (typeof LANGS)[number]

export type CvEntry = {
  title: string
  org: string
  period: string
  /** The role has no end date. */
  current: boolean
  highlights: string[]
}

export type Cv = {
  lang: Lang
  name: string
  jobTitle: string
  /** Header rows: location, then email and phone, then profiles. */
  contact: { text: string; href?: string }[][]
  labels: Record<
    'profile' | 'experience' | 'education' | 'skills' | 'sports' | 'qr',
    string
  >
  profile: string
  experience: CvEntry[]
  education: CvEntry[]
  skills: { label: string; items: string[] }[]
  sports: string[]
  /** Portfolio URL, encoded as the QR code. */
  portfolio?: { url: string }
}

const roleKey = (role: Role) => `${role.company}|${role.start}`

const COPY = {
  en: {
    labels: {
      profile: 'Profile',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      sports: 'Sports',
      qr: 'Learn more about me',
    },
    profile:
      'Mechanical engineer turned Technical Product Owner at BSH. Industrial IT & OT, software engineering and DevOps: I combine product leadership with deep technical expertise, building platforms that connect the shop floor with the digital enterprise.',
    headline: 'Technical Product Owner · Software & Platform Engineering',
    present: 'Present',
    months: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    location: 'Pamplona, Navarra, Spain',
    sportsLine: (title: string, org: string, since: string) =>
      `${title}, ${org} (since ${since})`,
  },
  es: {
    labels: {
      profile: 'Perfil',
      experience: 'Experiencia',
      education: 'Formación',
      skills: 'Competencias',
      sports: 'Deporte',
      qr: 'Conóceme mejor',
    },
    profile:
      'Ingeniero mecánico reconvertido en Technical Product Owner en BSH. TI y TO industrial, ingeniería de software y DevOps: combino liderazgo de producto con una sólida base técnica para construir plataformas que conectan la planta de producción con la empresa digital.',
    headline: 'Technical Product Owner · Ingeniería de software y plataformas',
    present: 'Actualidad',
    months: [
      'ene',
      'feb',
      'mar',
      'abr',
      'may',
      'jun',
      'jul',
      'ago',
      'sep',
      'oct',
      'nov',
      'dic',
    ],
    location: 'Pamplona, Navarra, España',
    sportsLine: (title: string, org: string, since: string) =>
      `${title}, ${org} (desde ${since})`,
  },
} as const

/** The degree that leads the Education section. */
const MAIN_EDUCATION = 'Universidad Pública de Navarra (UPNA)|2016-09'

/** Education stages too early to belong on a CV. */
const SKIP_EDUCATION = new Set(['Erreniega IP'])

export function formatMonth(value: string, lang: Lang): string {
  const [year, month] = value.split('-').map(Number)
  return `${COPY[lang].months[month - 1]} ${year}`
}

export function formatPeriod(
  role: Role,
  lang: Lang,
  precision: 'month' | 'year',
): string {
  const fmt = (value: string) =>
    precision === 'month' ? formatMonth(value, lang) : value.slice(0, 4)
  const start = fmt(role.start)
  const end = role.end ? fmt(role.end) : COPY[lang].present
  return start === end ? start : `${start} – ${end}`
}

function text(role: Role, lang: Lang): RoleText & { title: string } {
  const found = (lang === 'en' ? EN : ES)[roleKey(role)]
  if (!found)
    throw new Error(
      `CV: no ${lang.toUpperCase()} text for "${roleKey(role)}" in src/lib/cv/content.ts`,
    )
  return { ...found, title: found.title ?? role.title }
}

function entry(role: Role, lang: Lang, precision: 'month' | 'year'): CvEntry {
  const { title, highlights } = text(role, lang)
  return {
    title,
    org: role.company,
    period: formatPeriod(role, lang, precision),
    current: !role.end,
    highlights: highlights ?? [],
  }
}

/** Consecutive roles at the same company, in the order given. */
export function groupByOrg(entries: CvEntry[]): CvEntry[][] {
  const groups: CvEntry[][] = []
  for (const entry of entries) {
    const last = groups.at(-1)
    if (last && last[0].org === entry.org) last.push(entry)
    else groups.push([entry])
  }
  return groups
}

function skillGroups(lang: Lang): Cv['skills'] {
  return SKILLS.map(({ label, items }) => ({
    label: label[lang],
    items: items.map((item) => (typeof item === 'string' ? item : item[lang])),
  }))
}

function sportsLines(lang: Lang): string[] {
  const current = [...SPORTS_CAREER, ...SPORTS_ROLES].filter((r) => !r.end)
  return [
    ...current.map((role) => {
      const { title } = text(role, lang)
      return COPY[lang].sportsLine(title, role.company, role.start.slice(0, 4))
    }),
    ...SPORTS_EXTRA[lang],
  ]
}

export type CvContact = {
  phone?: string
  location?: string
  /** Public URL of the portfolio; adds a QR code to the CV. */
  siteUrl?: string
}

export function buildCv(lang: Lang, contact: CvContact = {}): Cv {
  const copy = COPY[lang]
  const email = LINKS.email.replace('mailto:', '')
  const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '')

  return {
    lang,
    name: SITE.author,
    jobTitle: copy.headline,
    contact: [
      [{ text: contact.location || copy.location }],
      [
        { text: email, href: LINKS.email },
        ...(contact.phone ? [{ text: contact.phone }] : []),
      ],
      [
        { text: strip(LINKS.linkedin), href: LINKS.linkedin },
        ...(contact.siteUrl
          ? [
              {
                text: strip(contact.siteUrl).replace(/\/$/, ''),
                href: contact.siteUrl,
              },
            ]
          : []),
      ],
    ],
    labels: copy.labels,
    profile: copy.profile,
    experience: ROLES.map((role) => entry(role, lang, 'month')),
    education: EDUCATION.filter((role) => !SKIP_EDUCATION.has(role.company))
      .sort(
        (a, b) =>
          Number(roleKey(b) === MAIN_EDUCATION) -
          Number(roleKey(a) === MAIN_EDUCATION),
      )
      .map((role) => entry(role, lang, 'year')),
    skills: skillGroups(lang),
    sports: sportsLines(lang),
    portfolio: contact.siteUrl ? { url: contact.siteUrl } : undefined,
  }
}
