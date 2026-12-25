import type { IconName } from '@terrazzo/ui'

export type Link = { label: string; href: string; external?: boolean }

export type Identity = {
  eyebrow: string
  name: string
  statement: string
  primary: Link
  secondary: Link
  location?: Link
  /** Memoji or portrait shown beside the name on wide screens. */
  image?: { src: string; alt: string }
  /** Words that rotate after the eyebrow text. */
  rotating?: string[]
  meta: { label: string; value: string }[]
}

export type Now = {
  /** Optional extra line, e.g. a sponsor-style joke. */
  sponsor?: { label: string; value: string }
  role: string
  building: string
  exploring: string[]
  updated: string
}

export type Featured = {
  name: string
  description: string
  tags: string[]
  caption: string
  href: string
  external?: boolean
}

export type Building = {
  status: string
  title: string
  summary: string
  tags: string[]
  href: string
}

export type StackItem = { name: string; useCases: string[] }

export type IconLink = Link & { icon: IconName; wide?: boolean }

export type Experiment = {
  slug: string
  title: string
  kind: string
  blurb: string
  overview: string
  /** "What I built" paragraph on the detail page. */
  built: string
  builtFor: string[]
  capabilities: string[]
  href: string
  external?: boolean
  action: string
  /** Image under public/, e.g. `/experiments/aurora.svg`. */
  cover?: string
}

export type RoleSection = { title: string; items: string[] }

export type Role = {
  company: string
  companyUrl?: string
  /** Company logo shown in the timeline header; falls back to a dot. */
  companyLogo?: string
  /** Fill the whole logo badge (crop) instead of fitting inside it. */
  companyLogoFill?: boolean
  title: string
  /** `YYYY-MM`; the timeline shows the year unless `period` is set. */
  start: string
  /** Leave out for a current role. */
  end?: string
  /** Custom period label (e.g., for academic stages). */
  period?: string
  type?: string
  summary?: string
  sections?: RoleSection[]
  skills?: string[]
  /** Overrides the timeline icon for this role. */
  icon?: IconName
  /** Image shown instead of the timeline icon (e.g. a league badge). */
  logo?: string
  /** Start collapsed instead of open. */
  collapsed?: boolean
}

export type Highlight = {
  title: string
  context: string
  problem: string
  approach: string
  result: string
  stack: string[]
}

export type Folder = { id: string; category: string; tools: string[] }

export type Place = {
  id: string
  code: string
  label: string
  note: string
  coords: string
  /** OpenStreetMap export/embed URL. */
  embed: string
  link: string
}

export type ShelfItem = {
  title: string
  /** Author, or a short note shown under the title. */
  author?: string
  category: string
  href?: string
  external?: boolean
}

export type ShelfFilter = { id: string; label: string }

export type LogEntry = { date: string; label: string; href?: string }
