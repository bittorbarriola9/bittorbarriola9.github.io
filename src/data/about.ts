import type { IconName } from '@terrazzo/ui'
import type { Folder, Place, ShelfItem } from '@terrazzo/portfolio'
import { LINKS } from '../config.ts'

export const INTRO = {
  greeting: "Hi, I'm Bittor!",
  tagline:
    'Mechanical engineer by diploma, Product Owner by job title, full-time tech addict by natural instinct.',
  /** Portrait shown beside the greeting. */
  portrait: '/images/profile/memoji_G_hello.png',
  portraitAlt: 'Bittor Barriola memoji waving hello',
  chips: [
    'Navarra',
    'IT Product Owner',
    '4 football teams',
    '3 padel teams',
    '1 espresso too many',
  ],
  chapters: [
    {
      title: 'The day job',
      icon: 'briefcase',
      text: 'The "serious corporate" world: endless Teams meetings, Jira tickets, roadmaps and planning sessions, and trying to make complicated things sound simple without starting another meeting about the meeting.',
    },
    {
      title: 'The geek side',
      icon: 'terminal',
      text: "My technical playground: VS Code always open, GitHub repos, Kubernetes, DevOps, dashboards and automations. It sadly gets smaller over time, but it's where I lose track of time. Outside work I'm still testing new tools, AI platforms and gadgets; some people relax with Netflix, I discover AI tools at 1AM.",
    },
    {
      title: 'Sport, my second OS',
      icon: 'football',
      text: "Futsal, football and padel, mostly. Four football teams and three padel teams sounds impressive until you realize it's probably poor time management with extra cardio.",
    },
    {
      title: 'Fuelled by coffee',
      icon: 'coffee',
      text: "I'm not completely sure whether my projects run on passion, curiosity or espresso-based survival. Most people online know me as bittorbarriola9, because apparently using the same username everywhere counts as a personal brand.",
    },
  ] satisfies { title: string; icon: IconName; text: string }[],
  closing:
    'This site is my little digital space to share projects, ideas, experiments and probably a few overly ambitious concepts that sounded easier in my head. If you made it this far, feel free to say hi or send a virtual coffee.',
}

export const FOLDERS: Folder[] = [
  {
    id: '01',
    category: 'product',
    tools: ['jira', 'confluence', 'miro', 'mural'],
  },
  {
    id: '02',
    category: 'build',
    tools: ['c#', 'python', 'javascript', 'astro'],
  },
  {
    id: '03',
    category: 'cloud',
    tools: ['gcp', 'rancher', 'jenkins', 'artifactory'],
  },
  {
    id: '04',
    category: 'data',
    tools: ['sql server', 'power bi', 'matlab', 'minitab'],
  },
]

/** Map embeds come from openstreetmap.org → Share → HTML. */
export const PLACES: Place[] = [
  {
    id: 'current',
    code: 'NA',
    label: 'Current',
    note: 'Based in Navarra, Spain. Studied Mechanical Engineering in Pamplona.',
    coords: '42.8125° N, 1.6458° W',
    embed:
      'https://www.openstreetmap.org/export/embed.html?bbox=-1.7058%2C42.7825%2C-1.5858%2C42.8425&layer=mapnik&marker=42.8125%2C-1.6458',
    link: 'https://www.openstreetmap.org/?mlat=42.8125&mlon=-1.6458#map=13/42.8125/-1.6458',
  },
]

export const SHELF: ShelfItem[] = [
  {
    title: 'GitHub',
    author: 'Code',
    category: 'build',
    href: LINKS.github,
    external: true,
  },
  {
    title: 'LinkedIn',
    author: 'Career',
    category: 'build',
    href: LINKS.linkedin,
    external: true,
  },
  {
    title: 'Instagram',
    author: 'Sport and life',
    category: 'life',
    href: LINKS.instagram,
    external: true,
  },
  {
    title: 'TikTok',
    author: 'Random',
    category: 'life',
    href: LINKS.tiktok,
    external: true,
  },
  {
    title: 'X',
    author: 'Tech and AI',
    category: 'craft',
    href: LINKS.x,
    external: true,
  },
  { title: 'Journal', author: 'This site', category: 'build', href: '/blog/' },
]

export const PHOTOS = {
  title: 'Sport and life',
  link: { label: 'Instagram', href: LINKS.instagram },
  categories: [{ label: 'All', href: LINKS.instagram }],
  text: 'Matches, trips and the occasional coffee live on Instagram.',
}
