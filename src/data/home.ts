import { yearsOfExperience, type IconLink } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'
import { ROLES } from './journey.ts'

export const IDENTITY = {
  eyebrow: 'IT Product Owner',
  rotating: [
    'Mechanical engineer by degree, geek by nature',
    'Sport junkie',
    'Proud geek',
    'Powered by caffeine',
  ],
  image: {
    src: '/images/profile/memoji_G_laptop.png',
    alt: 'Memoji of Bittor with a laptop',
  },
  name: SITE.title,
  statement:
    'Industrial IT is my job and my hobby, and BSH has been my playground from day one. Tell me the plan and I will probably commit.',
  primary: { label: 'See my journey', href: '/journey/' },
  secondary: { label: 'About me', href: '/about/' },
  location: { label: 'Based in Navarra, Spain', href: '/about/#place' },
  meta: [
    {
      label: 'Experience',
      // The warehouse job (2018) predates my IT career, so it is left out.
      value: `${yearsOfExperience(ROLES.filter((role) => role.company !== 'CBL Logistica'))} years`,
    },
    { label: 'Focus', value: 'Product / Industrial IT' },
    { label: 'Based', value: 'Navarra, ES' },
  ],
}

export const NOW = {
  role: 'IT Product Owner · BSH',
  building:
    'The Field Platform Edge Service: a microservices platform that connects the shop floor with the digital enterprise.',
  exploring: ['AI workflows', 'Kubernetes & DevOps', 'Automations'],
  sponsor: { label: 'Sponsor', value: 'Powered by caffeine' },
  updated: 'December 2026',
}

export const FEATURED = {
  name: 'This site',
  description:
    'Four lives in one repo: Jekyll, then SpaceAhead, now Terrazzo on Astro. Migrated with an AI pair programmer, deployed from GitHub Actions to GitHub Pages.',
  tags: ['Astro 7', 'Tailwind 4', 'GitHub Actions', 'Open source'],
  caption: 'Personal project, open source · read the code',
  href: SITE.sourceUrl,
  external: true,
}

export const BUILDING = {
  status: 'Exploring',
  title: 'AI workflows & automations',
  summary:
    'Finding where AI agents, scripts and integrations remove the boring parts of product and engineering work.',
  tags: ['AI', 'Automation', 'DevOps', 'Product'],
  href: '/journey/',
}

export const SELECTED_WORK = {
  title: 'Selected work',
  themes: [
    { label: 'Industrial IoT', icon: 'network' },
    { label: 'Cloud & DevOps', icon: 'layers' },
    { label: 'Data & Reporting', icon: 'chart' },
    { label: 'Automation', icon: 'terminal' },
  ] as const,
  href: '/journey/',
  action: 'View journey',
}

/** Names match brand icons in packages/ui/brands.ts; others get a monogram. */
export const STACK = [
  { name: 'Python', useCases: ['Scripts', 'Web apps', 'Automation'] },
  { name: 'C#', useCases: ['.NET middleware', 'Web apps'] },
  { name: 'TypeScript', useCases: ['Web projects', 'Tooling'] },
  { name: 'Google Cloud', useCases: ['Platform hosting', 'GCP adoption'] },
  { name: 'Power BI', useCases: ['Reports', 'Dashboards'] },
  { name: 'Jira', useCases: ['Backlogs', 'Roadmaps'] },
  { name: 'Figma', useCases: ['Design', 'Prototypes'] },
  { name: 'Astro', useCases: ['Content sites', 'This site'] },
]

export const TOOLS = {
  title: 'Current rotation',
  description: 'Apps I keep open for building, planning, and AI experiments.',
  tools: ['VS Code', 'Jira', 'Claude', 'ChatGPT'],
}

export const LIFE = {
  title: 'Life outside code',
  interests: [
    { label: 'Futsal', href: '/blog/', icon: 'trophy' },
    { label: 'Football', href: '/blog/', icon: 'trophy' },
    { label: 'Padel', href: LINKS.instagram, external: true, icon: 'camera' },
    { label: 'Journal', href: '/blog/', icon: 'compass' },
  ] satisfies IconLink[],
  caption: 'Four football teams, three padel teams and a lot of coffee.',
}

export const CONTACT = {
  href: LINKS.email,
  heading: 'Got an idea or a plan?',
  subheading: "Let's grab a virtual coffee.",
  action: 'Get in touch',
}
