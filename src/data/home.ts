import { yearsOfExperience, type IconLink } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'
import { ROLES } from './journey.ts'

export const IDENTITY = {
  eyebrow: 'IT Product Owner',
  rotating: ['Mechanical engineer turned IT', 'Sport junkie', 'Proud geek'],
  image: {
    src: '/images/profile/memoji_G_laptop.png',
    alt: 'Memoji of Bittor with a laptop',
  },
  name: SITE.title,
  statement:
    'Tech is my job and my hobby.\nBSH has been my playground from day one.\nAlways building, always learning, never bored.',
  primary: { label: 'See my journey', href: '/journey/' },
  secondary: { label: 'About me', href: '/about/' },
  meta: [
    {
      label: 'Experience',
      // The warehouse job (2018) predates my IT career, so it is left out.
      value: `${yearsOfExperience(ROLES.filter((role) => role.company !== 'CBL Logistica'))} years`,
    },
    { label: 'Focus', value: 'Industrial IT&OT / Software & DevOps' },
    { label: 'Based', value: 'Navarra, ES' },
  ],
}

export const NOW = {
  role: 'IT Product Owner · BSH',
  building:
    'Field Platform Edge Service: a microservices platform that connects the shop floor with the digital enterprise.',
  exploring: ['AI', 'DevOps', 'Cloud', 'Automation'],
  sponsor: { label: 'Sponsor', value: 'Powered by caffeine' },
  updated: 'December 2026',
}

export const SELECTED_WORK = {
  title: 'Selected work',
  themes: [
    { label: 'Edge platforms', icon: 'network' },
    { label: 'Cloud & DevOps', icon: 'layers' },
    { label: 'Software architecture', icon: 'chart' },
    { label: 'Automation', icon: 'terminal' },
  ] as const,
  href: '/journey/',
  action: 'View journey',
}

export const WORK_LIFE = {
  tile: 'daywork',
  title: 'On the clock',
  interests: [
    { label: 'Product ownership', href: '/journey/', icon: 'briefcase' },
    { label: 'Edge platforms', href: '/journey/', icon: 'network' },
    { label: 'Cloud & DevOps', href: '/journey/', icon: 'layers' },
    { label: 'Software architecture', href: '/journey/', icon: 'terminal' },
    { label: 'AI workflows', href: '/journey/', icon: 'spark' },
  ] satisfies IconLink[],
  caption: 'Industrial IT by day, microservices and Kubernetes by choice.',
}

export const LIFE = {
  title: 'Off the clock',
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
