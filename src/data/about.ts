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
      label: 'Home',
      lat: 42.7887,
      lng: -1.6926,
      color: '#2563eb',
      dir: 'top',
    },
    {
      label: 'Work',
      lat: 42.8298,
      lng: -1.5833,
      color: '#ea580c',
      dir: 'top',
    },
    {
      label: 'Sport',
      lat: 42.7866,
      lng: -1.6897,
      color: '#16a34a',
      dir: 'bottom',
    },
  ] satisfies MapMarker[],
}

export const SHELF_FILTERS = [
  { id: 'series', label: 'Series' },
  { id: 'films', label: 'Films' },
  { id: 'books', label: 'Books' },
]

/** Things I like and recommend. */
export const SHELF: ShelfItem[] = [
  { title: 'Vikingos', category: 'series' },
  { title: 'Slow Horses', category: 'series' },
  { title: 'Ted Lasso', category: 'series' },
  { title: 'Stranger Things', category: 'series' },
  { title: 'Breaking Bad', category: 'series' },
  { title: 'Peaky Blinders', category: 'series' },
  { title: 'Monk', category: 'series' },
  { title: 'La Casa de Papel', category: 'series' },
  { title: 'Sherlock', category: 'series' },
  { title: 'Mr. Robot', category: 'series' },
  { title: 'The Office', category: 'series' },
  { title: 'The Man in the High Castle', category: 'series' },
  { title: 'Pretty Little Liars', category: 'series' },
  { title: 'The Blacklist', category: 'series' },
  { title: 'Reacher', category: 'series' },
  { title: 'Castle', category: 'series' },
  { title: 'Alerta Cobra', category: 'series' },
  { title: 'Hawaii Five-0', category: 'series' },
  { title: 'Fast & Furious', author: 'Full saga', category: 'films' },
  { title: 'Harry Potter', author: 'Full saga', category: 'films' },
  { title: 'Air', category: 'films' },
  { title: 'Corazones de acero', category: 'films' },
  { title: 'Inside Out', category: 'films' },
  { title: 'The Equalizer', author: 'The saga', category: 'films' },
  { title: 'Gran Torino', category: 'films' },
  { title: 'Her', category: 'films' },
  { title: 'Interstellar', category: 'films' },
  { title: 'Intocable', category: 'films' },
  { title: 'Jojo Rabbit', category: 'films' },
  { title: 'Los juegos del hambre', author: 'Full saga', category: 'films' },
  { title: 'Memento', category: 'films' },
  { title: 'Origen', category: 'films' },
  { title: 'Seven', category: 'films' },
  { title: 'Shutter Island', category: 'films' },
  { title: 'Siempre a tu lado, Hachiko', category: 'films' },
  { title: 'Subcampeón', author: 'Zuhaitz Gurrutxaga', category: 'books' },
  {
    title: 'Por si las voces vuelven',
    author: 'Ángel Martín',
    category: 'books',
  },
  { title: 'Vestido de novia', author: 'Pierre Lemaitre', category: 'books' },
]

export const PHOTOS = {
  title: 'Sport and life',
  link: { label: 'Instagram', href: LINKS.instagram },
  categories: [{ label: 'All', href: LINKS.instagram }],
  text: 'Matches, trips and the occasional coffee live on Instagram.',
}
