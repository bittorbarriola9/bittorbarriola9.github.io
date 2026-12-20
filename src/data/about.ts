import type { ShelfItem } from '@terrazzo/portfolio'
import { LINKS } from '../config.ts'

export const INTRO = {
  greeting: "Hi, I'm Bittor!",
  tagline:
    'Mechanical engineer by diploma, Product Owner by job title, full-time tech addict by natural instinct.',
  /** Portrait shown beside the greeting. */
  portrait: '/images/profile/memoji_G_hello.png',
  portraitAlt: 'Bittor Barriola memoji waving hello',
  playerImage: '/images/profile/memoji_PlayerCard.png',
  player: {
    rating: 88,
    position: 'PO',
    name: '@bittorbarriola9',
    club: 'BSH',
    stats: [
      { label: 'PRO', value: 92 },
      { label: 'DEV', value: 78 },
      { label: 'OPS', value: 80 },
      { label: 'FUT', value: 84 },
      { label: 'PAD', value: 76 },
      { label: 'CAF', value: 99 },
    ],
  },
  terminal: {
    user: 'bittor@portfolio',
    questions: [
      {
        cmd: 'whoami',
        answer: [
          'Mechanical engineer by diploma, Product Owner by job title, full-time tech addict by natural instinct.',
        ],
      },
      {
        cmd: 'cat day_job.md',
        answer: [
          'The "serious corporate" world: endless Teams meetings, Jira tickets, roadmaps and planning sessions, and trying to make complicated things sound simple without starting another meeting about the meeting.',
        ],
      },
      {
        cmd: 'ls ~/geek_stuff',
        answer: [
          'VS Code always open, GitHub repos, Kubernetes, DevOps, dashboards and automations. It sadly gets smaller over time, but it is where I lose track of time.',
          'Some people relax with Netflix, I discover AI tools at 1AM.',
        ],
      },
      {
        cmd: './play_sports.sh',
        answer: [
          'Futsal, football and padel, mostly. Four football teams and three padel teams sounds impressive until you realize it is probably poor time management with extra cardio.',
        ],
      },
      {
        cmd: 'coffee --status',
        answer: [
          'I am not completely sure whether my projects run on passion, curiosity or espresso-based survival. Status: 1 espresso too many.',
        ],
      },
      {
        cmd: 'cat why_this_site.txt',
        answer: [
          'This site is my little digital space to share projects, ideas, experiments and probably a few overly ambitious concepts that sounded easier in my head. Most people online know me as bittorbarriola9, because apparently using the same username everywhere counts as a personal brand.',
        ],
      },
    ],
  },
}

export type MapMarker = {
  label: string
  lat: number
  lng: number
  color: string
  dir: 'top' | 'bottom'
}

export const MAP = {
  heading: 'Based in Navarra, Spain',
  coords: '42.7887° N, 1.6926° W',
  markers: [
    {
      label: 'Home · Zizur Mayor',
      lat: 42.7887,
      lng: -1.6926,
      color: '#16a34a',
      dir: 'top',
    },
    {
      label: 'Work · BSH Huarte',
      lat: 42.8298,
      lng: -1.5833,
      color: '#2563eb',
      dir: 'top',
    },
    {
      label: 'Futsal & padel · Zizur',
      lat: 42.7866,
      lng: -1.6897,
      color: '#ea580c',
      dir: 'bottom',
    },
  ] satisfies MapMarker[],
}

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
