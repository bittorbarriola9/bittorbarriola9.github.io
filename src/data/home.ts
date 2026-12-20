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
    { label: 'Product Ownership', href: '/journey/', icon: 'briefcase' },
    { label: 'Edge Platform', href: '/journey/', icon: 'network' },
    {
      label: 'Cloud, DevOps & Architecture',
      href: '/journey/',
      icon: 'layers',
      wide: true,
    },
    { label: 'AI', href: '/journey/', icon: 'spark' },
    { label: 'Industrial IT', href: '/journey/', icon: 'terminal' },
  ] satisfies IconLink[],
}

export const LIFE = {
  title: 'Off the clock',
  interests: [
    { label: 'Futsal & Football', href: '/blog/', icon: 'football' },
    { label: 'Padel', href: LINKS.instagram, external: true, icon: 'tennis' },
    {
      label: 'Quality time with my partner',
      href: '/about/',
      icon: 'handshake',
      wide: true,
    },
    { label: 'Tech', href: LINKS.github, external: true, icon: 'cpu' },
    { label: 'Films & Series', href: '/about/', icon: 'popcorn' },
  ] satisfies IconLink[],
}

export const CONTACT = {
  href: LINKS.email,
  heading: 'Got an idea or a plan?',
  subheading: "Let's grab a virtual coffee.",
  action: 'Get in touch',
}

export const SITE_NOTE =
  'This site is my little digital space to share projects, ideas, experiments and probably a few overly ambitious concepts that sounded easier in my head. If you made it this far, feel free to say hi or send a virtual coffee.'
