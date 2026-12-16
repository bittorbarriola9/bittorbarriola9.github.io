import { yearsOfExperience, type IconLink } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'
import { ROLES } from './journey.ts'

export const IDENTITY = {
  eyebrow: 'IT Product Owner in Navarra',
  name: SITE.title,
  statement:
    'Sport junkie, proud geek and certified workaholic. Tell me the plan and I will probably commit. Powered by caffeine.',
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
  updated: 'December 2026',
}

export const FEATURED = {
  name: 'This site',
  description:
    'My personal corner of the internet: portfolio, journal and side projects. Started on Jekyll, moved to Astro, now running on Terrazzo.',
  tags: ['Astro', 'Tailwind CSS', 'GitHub Pages', 'Open source'],
  caption: 'Personal project, open source',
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
    { label: 'Futsal', href: LINKS.instagram, external: true, icon: 'spark' },
    {
      label: 'Football',
      href: LINKS.instagram,
      external: true,
      icon: 'compass',
    },
    { label: 'Padel', href: LINKS.instagram, external: true, icon: 'triangle' },
    {
      label: 'Open Source',
      href: LINKS.github,
      external: true,
      icon: 'camera',
    },
  ] satisfies IconLink[],
  caption: 'Four football teams, three padel teams and a lot of coffee.',
}

export const CONTACT = {
  href: LINKS.email,
  heading: 'Got an idea or a plan?',
  subheading: "Let's grab a virtual coffee.",
  action: 'Get in touch',
}
