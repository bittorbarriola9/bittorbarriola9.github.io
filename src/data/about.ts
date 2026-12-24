import type { ShelfItem } from '@terrazzo/portfolio'
import type { IconName } from '@terrazzo/ui'

export const INTRO = {
  greeting: "Hi, I'm Bittor!",
  tagline:
    'Mechanical engineer by diploma, Product Owner by job title, full-time tech addict by natural instinct.',
  /** Portrait shown beside the greeting. */
  portrait: '/images/profile/memoji_G_hello.png',
  portraitAlt: 'Bittor Barriola memoji waving hello',
  playerImage: '/images/profile/memoji_PlayerCard.png',
  player: {
    rating: 97,
    position: 'PO',
    name: '@bittorbarriola9',
    club: 'BB9',
    stats: [
      { label: 'PRO', value: 92 },
      { label: 'CAF', value: 99 },
      { label: 'DEV', value: 78 },
      { label: 'OPS', value: 80 },
      { label: 'FUT', value: 84 },
      { label: 'PAD', value: 76 },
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

export const SHELF_FILTERS = [
  { id: 'films', label: 'Films' },
  { id: 'series', label: 'Series' },
  { id: 'books', label: 'Books' },
]

export type DayStep = {
  time: string
  label: string
  icon: IconName
}

export type DayVariant = {
  id: string
  label: string
  icon: IconName
  steps: DayStep[]
}

/** Draft times and steps, in order. Edit freely. */
export const DAY = {
  title: 'A day in my life',
  variants: [
    {
      id: 'work',
      label: 'Work day',
      icon: 'briefcase',
      steps: [
        { time: '06:00', label: 'Wake up', icon: 'alarm-clock' },
        { time: '06:05', label: 'First coffee', icon: 'coffee' },
        { time: '06:45', label: 'Head to the office', icon: 'car' },
        { time: '07:00', label: 'Emails', icon: 'mail' },
        { time: '08:00', label: 'Coffee', icon: 'coffee' },
        { time: '09:00', label: 'Meetings', icon: 'users' },
        { time: '10:00', label: 'Deep work', icon: 'laptop' },
        { time: '11:00', label: 'Coffee', icon: 'coffee' },
        { time: '11:30', label: 'Deep work', icon: 'laptop' },
        { time: '12:00', label: 'Meetings', icon: 'users' },
        { time: '14:00', label: 'Lunch', icon: 'utensils' },
        { time: '14:30', label: 'Another coffee', icon: 'coffee' },
        { time: '14:35', label: 'Back to work', icon: 'laptop' },
        { time: '16:30', label: 'Back Home', icon: 'car' },
        { time: '17:00', label: 'Coffee', icon: 'coffee' },
        { time: '17:05', label: 'GeekTime', icon: 'laptop' },
        { time: '19:00', label: 'Futsal/Padel', icon: 'tennis' },
        { time: '21:30', label: 'Dinner', icon: 'utensils' },
        { time: '22:00', label: 'Film or series', icon: 'tv' },
        { time: '23:00', label: 'Sleep', icon: 'bed-double' },
      ],
    },
    {
      id: 'weekend',
      label: 'Weekend',
      icon: 'sun',
      steps: [
        { time: '08:00', label: 'Wake up', icon: 'alarm-clock' },
        { time: '08:15', label: 'Slow coffee', icon: 'coffee' },
        { time: '09:00', label: 'Side project', icon: 'laptop' },
        { time: '11:00', label: 'Coffee', icon: 'coffee' },
        { time: '11:30', label: 'Padel', icon: 'tennis' },
        { time: '14:30', label: 'Lunch', icon: 'utensils' },
        { time: '15:00', label: 'Coffee', icon: 'coffee' },
        { time: '17:00', label: 'Time with my partner', icon: 'heart' },
        { time: '20:30', label: 'Dinner with friends/partner', icon: 'beer' },
        { time: '22:00', label: 'Film or series', icon: 'tv' },
        { time: '00:00', label: 'Sleep', icon: 'bed-double' },
      ],
    },
    {
      id: 'match',
      label: 'Match day',
      icon: 'trophy',
      steps: [
        { time: '08:00', label: 'Wake up', icon: 'alarm-clock' },
        { time: '08:15', label: 'Coffee', icon: 'coffee' },
        { time: '09:00', label: 'Side project', icon: 'laptop' },
        { time: '13:00', label: 'Lunch', icon: 'utensils' },
        { time: '14:00', label: 'Coffee', icon: 'coffee' },
        { time: '16:00', label: 'Kick-off', icon: 'football' },
        { time: '18:00', label: 'Post-match beers', icon: 'beer' },
        { time: '21:30', label: 'Dinner', icon: 'utensils' },
        { time: '23:00', label: 'Series, legs up', icon: 'tv' },
        { time: '00:00', label: 'Sleep', icon: 'bed-double' },
      ],
    },
  ] satisfies DayVariant[],
}

export type StrengthDomain =
  | 'executing'
  | 'influencing'
  | 'relationship'
  | 'strategic'

export type Strength = {
  name: string
  domain: StrengthDomain
  line?: string
}

export type LifeItem = {
  icon: IconName
  title: string
  /** A few words, shown around the portrait. */
  short: string
  /** Shown when the item is hovered or tapped. */
  detail: string
}

/** First draft, in my own words. Edit freely. */
export const VALUES = {
  title: 'Values',
  tabs: [
    { id: 'strengths', label: 'Strengths', icon: 'trophy' },
    { id: 'work', label: 'At work', icon: 'briefcase' },
    { id: 'life', label: 'Off the clock', icon: 'heart' },
  ] satisfies { id: string; label: string; icon: IconName }[],
  domains: {
    executing: { label: 'Executing', color: '#a855f7' },
    influencing: { label: 'Influencing', color: '#f97316' },
    relationship: { label: 'Relationship', color: '#3b82f6' },
    strategic: { label: 'Strategic', color: '#22c55e' },
  } satisfies Record<StrengthDomain, { label: string; color: string }>,
  strengths: {
    intro:
      'My Gallup CliftonStrengths top 10 out of 34. Three of my top five are about getting things done, the other two about thinking them through first.',
    top: [
      {
        name: 'Achiever',
        domain: 'executing',
        line: "If it's on my list, it gets done. I also tend to put more on the list than I should.",
      },
      {
        name: 'Analytical',
        domain: 'strategic',
        line: 'I want to know why something happens before I decide what to do about it.',
      },
      {
        name: 'Deliberative',
        domain: 'executing',
        line: 'I think things through before I act. Sometimes it looks like hesitation, it is homework.',
      },
      {
        name: 'Learner',
        domain: 'strategic',
        line: 'Learning something new excites me more than mastering it. Hello, 1AM AI tools.',
      },
      {
        name: 'Arranger',
        domain: 'executing',
        line: 'I enjoy putting people, tasks and resources in the right place so the whole thing flows.',
      },
    ],
    next: [
      { name: 'Competition', domain: 'influencing' },
      { name: 'Maximizer', domain: 'influencing' },
      { name: 'Focus', domain: 'executing' },
      { name: 'Strategic', domain: 'strategic' },
      { name: 'Relator', domain: 'relationship' },
    ],
  } satisfies { intro: string; top: Strength[]; next: Strength[] },
  work: [
    {
      title: 'How I see myself',
      items: [
        'Shy and reserved by nature. I measure my words before I say them.',
        'Structure, rigour and curiosity are where I feel strongest.',
        'Self-taught: if I need a tool, I learn it.',
        'Workaholic. Self-diagnosed, peer-reviewed.',
        "Delegating is hard. If I do it myself, I know it's done my way.",
        'Saying "no" is even harder.',
      ],
    },
    {
      title: 'How others see me',
      items: [
        'Reliable: if I take something on, it gets delivered.',
        'Organised and always willing to help or explain.',
        'Quick to pick up any new technology or product.',
        'Easy to approach, honest, someone people trust.',
      ],
    },
    {
      title: "What I'm working on",
      items: [
        'Delegating more and trusting other ways of doing things.',
        'Recovering workaholic: disconnecting, and not filling every free hour with work. Progress: ongoing.',
        'Staying calm and warm when things get messy or rushed.',
        'Not expecting from others the same pace I demand from myself.',
      ],
    },
  ],
  life: {
    portrait: '/images/profile/memoji_G_heart1.png',
    portraitAlt: 'Bittor memoji making a heart with his hands',
    intro:
      'The people and things that keep me going when the laptop is closed. Hover or tap around me.',
    items: [
      {
        icon: 'house',
        title: 'Family',
        short: 'Parents and siblings',
        detail:
          'My parents and my siblings, without a doubt. Basically, they are just always there.',
      },
      {
        icon: 'heart',
        title: 'A S',
        short: 'Part of me',
        detail:
          "Same tastes, same way of being, and we just get each other. She's the one who makes me forget about everything else. Getaways packed with plans, sport, climbing and good food, cinema and series nights, or just a quiet plan making each other laugh.",
      },
      {
        icon: 'football',
        title: 'Sport',
        short: 'Mandatory',
        detail:
          'Futsal, football and padel. Four football teams and three padel teams. The dressing room is my other group chat.',
      },
      {
        icon: 'plane',
        title: 'Travel',
        short: 'Anywhere',
        detail:
          'I love discovering new countries, cultures and places, and colouring one more spot on my world map.',
      },
      {
        icon: 'map-pin',
        title: 'Roots',
        short: 'Always a return ticket.',
        detail:
          'Travelling, yes. But home is here, in Navarra, and that is not changing.',
      },
      {
        icon: 'leaf',
        title: 'Simple life',
        short: 'Calm, tidy, no drama.',
        detail:
          "I'm a quiet guy, not much of a wild one. I like my life calm, a bit under control, simple and without complications.",
      },
      {
        icon: 'beer',
        title: 'Friends',
        short: 'Since forever.',
        detail:
          'My lifelong cuadrilla, and we are really close. Almost every weekend together: drinks, dinners, long chats, and holidays or trips together whenever we can.',
      },
    ] satisfies LifeItem[],
    values: ['Loyalty', 'Hard work', 'Commitment'],
  },
}

export type SetupSlot =
  | 'phone'
  | 'watch'
  | 'tablet'
  | 'tabletKeyboard'
  | 'laptop'
  | 'earbuds'
  | 'mouse'
  | 'keyboard'
  | 'monitors'
  | 'webcam'
  | 'keys'

export type SetupItem = {
  slot: SetupSlot
  kind: string
  name: string
  note?: string
}

export type SetupVariant = {
  id: string
  label: string
  icon: IconName
  /** Text on the wall sign. */
  sign: string
  items: SetupItem[]
}

const watch: SetupItem = {
  slot: 'watch',
  kind: 'Watch',
  name: 'Apple Watch Series 9',
  note: 'Closing rings, one padel match at a time.',
}
const earbuds: SetupItem = {
  slot: 'earbuds',
  kind: 'Earbuds',
  name: 'AirPods Pro 2',
  note: 'Noise cancelling for the open space.',
}
const keys: SetupItem = {
  slot: 'keys',
  kind: 'Car keys',
  name: 'Audi A3 TFSIe S Line',
  note: 'Plug-in hybrid. The AirTag keeps them from getting lost.',
}

/** Draft notes, edit freely. Items shared by both desks reuse the same object. */
export const SETUP = {
  title: 'My setup',
  subtitle: 'Hover or tap the pieces. Switch between my desk at home and the one at the office.',
  variants: [
    {
      id: 'personal',
      label: 'Personal',
      icon: 'house',
      sign: 'BB9',
      items: [
        {
          slot: 'laptop',
          kind: 'Laptop',
          name: 'MacBook Air M3',
          note: 'Light enough to follow me everywhere.',
        },
        {
          slot: 'tablet',
          kind: 'Tablet',
          name: 'iPad Pro M1',
          note: 'M1 and still going strong.',
        },
        {
          slot: 'tabletKeyboard',
          kind: 'Tablet keyboard',
          name: 'Apple Magic Keyboard',
          note: 'Turns the iPad into a tiny laptop.',
        },
        {
          slot: 'monitors',
          kind: 'Monitors',
          name: 'BenQ PD2700U + BenQ PD2705Q',
          note: 'Two 27" screens, because one tab was never enough.',
        },
        {
          slot: 'keyboard',
          kind: 'Keyboard',
          name: 'Logitech G915 X TKL',
          note: 'Low-profile and compact.',
        },
        {
          slot: 'mouse',
          kind: 'Mouse',
          name: 'Logitech MX Master 4',
          note: 'Where my hand ends up resting.',
        },
        {
          slot: 'webcam',
          kind: 'Webcam',
          name: 'Logitech StreamCam',
        },
        {
          slot: 'phone',
          kind: 'Phone',
          name: 'iPhone 16 Pro',
          note: 'Alarm clock, camera and 80% of my notifications.',
        },
        watch,
        earbuds,
        keys,
      ],
    },
    {
      id: 'work',
      label: 'Work',
      icon: 'briefcase',
      sign: 'B/S/H/',
      items: [
        {
          slot: 'laptop',
          kind: 'Laptop',
          name: 'Lenovo ThinkPad T14 Gen 3',
          note: 'Corporate-approved and Teams-ready.',
        },
        {
          slot: 'monitors',
          kind: 'Monitors',
          name: 'Dell UltraSharp 27" x2',
          note: 'Roadmaps on one, Jira on the other.',
        },
        {
          slot: 'keyboard',
          kind: 'Keyboard',
          name: 'Logitech G915 X TKL',
          note: 'Same as at home. It comes with me.',
        },
        {
          slot: 'mouse',
          kind: 'Mouse',
          name: 'Logitech MX Master 4',
          note: 'Same as at home. It comes with me.',
        },
        {
          slot: 'webcam',
          kind: 'Webcam',
          name: 'Logitech C920',
          note: 'The face for the meetings.',
        },
        {
          slot: 'phone',
          kind: 'Phone',
          name: 'iPhone 16e',
        },
        { ...watch, note: 'The same one. It goes where I go.' },
        earbuds,
        keys,
      ],
    },
  ] satisfies SetupVariant[],
}
