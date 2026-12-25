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
  /** Any CSS color; `hsl(var(--primary))` follows the site accent. */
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
      color: 'hsl(var(--primary))',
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
  'executing' | 'influencing' | 'relationship' | 'strategic'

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
  work: {
    intro:
      'How I see myself, how the people around me see me, and what I am still working on.',
    columns: [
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
  },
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
  subtitle:
    'Hover or tap the pieces. Switch between my desk at home and the one at the office.',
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

export type QuizQuestion = {
  q: string
  /** The first option is the correct one. Options are shuffled on screen. */
  options: string[]
  /** Shown after answering. */
  why: string
}

/** Draft. The game picks a random set of `rounds` questions each time. */
export const QUIZ = {
  title: 'How well do you know me?',
  subtitle:
    '10 random questions. Pick an answer and find out how close you were.',
  rounds: 10,
  levels: [
    {
      min: 10,
      title: 'Are you my mum?',
      text: 'Perfect score. Either we grew up together or you read this page twice.',
    },
    {
      min: 8,
      title: 'Cuadrilla material',
      text: 'You know me better than most of my group chats.',
    },
    {
      min: 6,
      title: 'Teammate level',
      text: "We've definitely shared a dressing room, or at least a coffee.",
    },
    {
      min: 4,
      title: 'Nice to meet you',
      text: 'A decent start. A couple of espressos and we fix the rest.',
    },
    {
      min: 0,
      title: 'Total stranger',
      text: "We've never met, have we? Scroll back up and try again.",
    },
  ],
  questions: [
    {
      q: 'How many coffees on a normal work day?',
      options: ['4 or more', '1', '2 or 3', 'None, I drink tea'],
      why: 'The day starts with one at 06:05 and they keep coming until the evening.',
    },
    {
      q: 'What time does my alarm go off on a work day?',
      options: ['06:00', '07:30', '08:30', 'Alarm? I wake up whenever'],
      why: '06:00. The office mornings are mine.',
    },
    {
      q: 'Early bird or night owl?',
      options: [
        'Early bird, even at weekends',
        'Night owl',
        'Depends on the day',
        'Both, I barely sleep',
      ],
      why: 'Not a big fan of late nights. A chill plan, a film and off to bed.',
    },
    {
      q: 'Big night out or quiet night in?',
      options: [
        'Quiet night in with my partner and a film',
        'Party until sunrise',
        'Night Padel',
        'Gaming all night',
      ],
      why: 'Partying until late is not really my thing.',
    },
    {
      q: 'How do I take my coffee?',
      options: ['Espresso', 'Latte', 'Iced coffee', 'Capuccino'],
      why: 'Short and strong. Many times a day.',
    },
    {
      q: "What's always in my fridge?",
      options: ['Hummus', 'Sushi', 'Energy drinks', 'Kombucha'],
      why: 'Hummus. Always.',
    },
    {
      q: 'Which streaming service is my favourite?',
      options: ['Apple TV', 'Netflix', 'HBO Max', 'Prime Video'],
      why: 'Apple TV. Ted Lasso and Slow Horses might have something to do with it.',
    },
    {
      q: 'What did I study?',
      options: [
        'Mechanical engineering',
        'Computer science',
        'Business',
        'Telecom engineering',
      ],
      why: 'Mechanical engineer by diploma, tech addict by instinct.',
    },
    {
      q: "What's my job title?",
      options: [
        'Product Owner',
        'Software developer',
        'Data scientist',
        'Project manager',
      ],
      why: 'Product Owner: roadmaps, Jira and making complicated things sound simple.',
    },
    {
      q: 'How did I end up at my company?',
      options: ['By mistake', 'LinkedIn', 'InfoJobs', 'A friend got me in'],
      why: 'An administrative mix-up during my final-year internship. Best mistake ever.',
    },
    {
      q: 'My #1 Gallup strength?',
      options: ['Achiever', 'Communication', 'Woo', 'Adaptability'],
      why: "If it's on my list, it gets done.",
    },
    {
      q: 'Dark mode or light mode?',
      options: [
        'Dark mode',
        'Light mode',
        'Automatic',
        'Whatever comes by default',
      ],
      why: 'Dark mode, everywhere. Like this website.',
    },
    {
      q: 'The tool I could not work without?',
      options: ['AI', 'Excel', 'Jira', 'Post-its'],
      why: 'AI. It is in almost everything I do now.',
    },
    {
      q: "What's harder for me at work?",
      options: [
        'Delegating',
        'Public speaking',
        'Waking up early',
        'Learning new tools',
      ],
      why: "Delegating. If I do it myself, I know it's done my way.",
    },
    {
      q: 'If I could keep only one sport?',
      options: ['Futsal', 'Football', 'Padel', 'Climbing'],
      why: 'Futsal. Padel and football will understand.',
    },
    {
      q: 'Which position do I play in futsal?',
      options: [
        'Defender (cierre)',
        'Goalkeeper',
        'Pivot (striker)',
        'Winger (ala)',
      ],
      why: 'Cierre: the last line before the keeper.',
    },
    {
      q: 'Which teams do I support?',
      options: [
        'Real Sociedad and Real Madrid',
        'Osasuna',
        'Athletic Club',
        'FC Barcelona',
      ],
      why: 'Real Sociedad and Real Madrid. Yes, both.',
    },
    {
      q: 'My favourite athlete?',
      options: [
        'Karim Benzema',
        'Cristiano Ronaldo',
        'Lionel Messi',
        'Rafa Nadal',
      ],
      why: 'Karim Benzema.',
    },
    {
      q: 'What happens after a match?',
      options: [
        'Post-match beers',
        'Ice bath',
        'Straight home to stretch',
        'Watch the replay',
      ],
      why: 'The third half is sacred.',
    },
    {
      q: 'Shy or the life of the party?',
      options: [
        'Shy and reserved',
        'Life of the party',
        'Depends on the beer count',
        'The DJ',
      ],
      why: 'Shy and reserved. Give me some time and some trust.',
    },
    {
      q: 'Which sport do I share with my partner?',
      options: ['Climbing', 'Running', 'Padel', 'Cycling'],
      why: 'Climbing, on our getaways.',
    },
    {
      q: 'Where would you find me on a Saturday night?',
      options: [
        'Dinner with friends or my partner',
        'Clubbing',
        'Coding alone',
        'Asleep at 21:00',
      ],
      why: 'Dinners with friends or my partner. Almost every weekend.',
    },
    {
      q: 'Travel or stay home?',
      options: [
        'Travel, always with a return ticket',
        'Stay home forever',
        'Move abroad for good',
        'Digital nomad',
      ],
      why: 'I love filling my world map, but home is Navarra.',
    },
    {
      q: 'Mountain or beach?',
      options: ['Mountain', 'Beach', 'Pool', 'City'],
      why: 'Mountain.',
    },
    {
      q: 'The best place I have visited?',
      options: ['Maldives', 'China', 'Japan', 'Mexico'],
      why: 'The Maldives. Hard to beat.',
    },
    {
      q: 'San Fermín: all in or run away?',
      options: ['All in', 'Run away', 'Only the fireworks', 'Watch it on TV'],
      why: 'All in. I am from Navarra after all.',
    },
    {
      q: 'My favourite series of all time?',
      options: [
        'Peaky Blinders',
        'Breaking Bad',
        'The Office',
        'Stranger Things',
      ],
      why: 'Peaky Blinders. By order of… you know.',
    },
    {
      q: 'Which car do I drive?',
      options: [
        'Audi A3 plug-in hybrid',
        'Tesla Model 3',
        'Seat León',
        'I cycle everywhere',
      ],
      why: 'Audi A3 TFSIe S Line. The AirTag keeps the keys from getting lost.',
    },
    {
      q: 'iPhone or Android?',
      options: ['iPhone', 'Android', 'A Nokia 3310', 'Both'],
      why: 'iPhone. Have you seen my setup?',
    },
    {
      q: 'Which system?',
      options: ['macOS', 'Windows', 'Linux', 'ChromeOS'],
      why: 'macOS at home. Windows at work, because corporate.',
    },
    {
      q: 'Sensitive or tough as nails?',
      options: [
        'Sensitive',
        'Tough as nails',
        'Only during sad films',
        'Never cried',
      ],
      why: 'Definitely sensitive.',
    },
    {
      q: 'Beer or wine?',
      options: ['Beer', 'Wine', 'Neither', 'Cocktails'],
      why: 'Beer. Especially after a match.',
    },
    {
      q: 'My favourite colour?',
      options: ['Blue', 'Orange', 'Green', 'Black'],
      why: 'Blue.',
    },
    {
      q: 'Formula 1 or MotoGP?',
      options: ['Formula 1', 'MotoGP', 'Neither', 'Rally'],
      why: 'Formula 1.',
    },
    {
      q: 'Do I want kids someday?',
      options: ['Yes', 'No', 'Not sure', 'I prefer dogs'],
      why: 'Yes.',
    },
    {
      q: 'Sweet or savoury?',
      options: ['Sweet', 'Savoury', 'Both', 'Neither'],
      why: 'Sweet tooth.',
    },
    {
      q: 'Spanish omelette: with or without onion?',
      options: [
        'With onion, always',
        'Without onion',
        'Whatever comes',
        'I do not eat omelette',
      ],
      why: 'With onion. Always. Non-negotiable.',
    },
    {
      q: 'How do I like my steak?',
      options: ['Very rare', 'Medium', 'Well done', 'I do not eat meat'],
      why: 'Very rare. Barely introduced to the grill.',
    },
    {
      q: 'Burger or pizza?',
      options: ['Pizza', 'Burger'],
      why: 'Pizza. No debate.',
    },
    {
      q: 'Am I a workaholic?',
      options: ['Yes', 'No'],
      why: 'Self-diagnosed, peer-reviewed. Recovering, progress ongoing.',
    },
    {
      q: 'Which company do I work for?',
      options: ['BSH', 'Volkswagen', 'Google', 'Amazon'],
      why: 'BSH, first as an intern and now as Product Owner.',
    },
    {
      q: 'Since when have I been a Product Owner?',
      options: ['2024', '2021', '2022', '2026'],
      why: 'October 2024, after almost three years as an IT technician and software engineer.',
    },
    {
      q: 'Which country was NOT on work trips?',
      options: ['Brazil', 'Poland', 'Turkey', 'China'],
      why: 'No business there.',
    },
    {
      q: 'Which cloud do I work with?',
      options: ['GCP', 'AWS', 'Azure', 'Oracle Cloud'],
      why: 'Google Cloud, just a bit.',
    },
    {
      q: 'What is the first thing I do at the office?',
      options: ['Emails', 'A stand-up', 'Deep work', 'Go to the gym'],
      why: 'Emails at 07:00, before the meetings start.',
    },
    {
      q: 'What time do I usually have lunch on a work day?',
      options: ['14:00', '12:30', '13:00', '15:30'],
      why: '14:00, with a coffee right after.',
    },
    {
      q: 'What time do I go to sleep on a work day?',
      options: ['23:00', '21:30', '01:00', '03:00'],
      why: '23:00. At weekends I stretch it to midnight.',
    },
    {
      q: 'What time is my first coffee of the day?',
      options: ['06:05', '07:30', '09:00', '11:00'],
      why: 'Five minutes after the alarm.',
    },
    {
      q: 'What am I doing at 19:00 on a work day?',
      options: ['Futsal or padel', 'The gym', 'Watching Netflix', 'Gaming'],
      why: 'Sport comes before dinner.',
    },
    {
      q: 'How many monitors are on my desk at home?',
      options: ['2', '1', '3', '4'],
      why: 'Two 27" screens, because one tab was never enough.',
    },
    {
      q: 'What is my username everywhere?',
      options: ['bittorbarriola9', 'bbarriola', 'bittor_dev', 'bb99'],
      why: 'Using the same one everywhere counts as a personal brand.',
    },
    {
      q: 'Which of these strengths is in my Gallup top 5?',
      options: ['Analytical', 'Empathy', 'Woo', 'Positivity'],
      why: 'Achiever, Analytical, Deliberative, Learner and Arranger.',
    },
    {
      q: 'What do I find harder?',
      options: ['Saying "no"', 'Saying "yes"', 'Saying sorry', 'Saying hello'],
      why: 'Saying "no". Still working on it.',
    },
    {
      q: 'Which of these is one of my values?',
      options: ['Loyalty', 'Fame', 'Luck', 'Fashion'],
      why: 'Loyalty, hard work and commitment.',
    },
    {
      q: 'Which university did I go to?',
      options: [
        'UPNA',
        'Universidad de Navarra',
        'UPV/EHU',
        'Universidad de Zaragoza',
      ],
      why: 'Universidad Pública de Navarra, Mechanical Engineering.',
    },
    {
      q: 'What am I doing on a Saturday at 11:00?',
      options: ['Playing padel', 'Sleeping in', 'Running', 'Climbing'],
      why: 'Padel, right after the morning coffee.',
    },
    {
      q: 'What am I doing on a weekend at 09:00?',
      options: ['A side project', 'Sleeping in', 'Brunch', 'The gym'],
      why: 'Side projects, with a slow coffee.',
    },
    {
      q: 'What time do I wake up at weekends?',
      options: ['08:00', '06:00', '10:30', 'Midday'],
      why: '08:00, with a slow coffee.',
    },
    {
      q: 'What is a classic plan with my partner?',
      options: [
        'Cinema and series nights',
        'Salsa classes',
        'Karaoke',
        'Cooking classes',
      ],
      why: 'Films and series, or just a quiet plan making each other laugh.',
    },
    {
      q: 'Which of these films is on my shelf?',
      options: ['Interstellar', 'Titanic', 'Avatar', 'Frozen'],
      why: 'Interstellar, plus Origen, Memento and Shutter Island.',
    },
    {
      q: 'Which of these series is on my shelf?',
      options: [
        'Slow Horses',
        'Succession',
        'House of Dragons',
        'Game of Thrones',
      ],
      why: 'Slow Horses, along with Ted Lasso and Monk.',
    },
    {
      q: 'Which saga have I watched in full?',
      options: [
        'Fast & Furious',
        'Star Wars',
        'Twilight',
        'The Lord of the Rings',
      ],
      why: 'Fast & Furious, together with Harry Potter and The Hunger Games.',
    },
    {
      q: 'Which programming language do I prefer?',
      options: ['Python', 'Rust', 'Visual Basic', 'C#'],
      why: 'Python. Simple, readable and it does the job.',
    },
    {
      q: 'Am I an Apple fanboy?',
      options: ['Yes', 'No'],
      why: 'iPhone, Watch, iPad, MacBook, AirPods and AirTag. Case closed.',
    },
    {
      q: 'Cats or dogs?',
      options: ['Dogs', 'Cats'],
      why: 'Dogs. Hachiko did not help.',
    },
    {
      q: 'Spotify or Apple Music?',
      options: ['Apple Music', 'Spotify'],
      why: 'Apple Music. It is part of the ecosystem.',
    },
    {
      q: 'Do I like cooking?',
      options: ['Yes', 'No'],
      why: 'Yes. Good food is part of the plan.',
    },
    {
      q: 'Who climbs better?',
      options: ['Ainhoa', 'Bittor'],
      why: 'Ainhoa. I just hold the rope and say it was my plan.',
    },
    {
      q: 'Which superpower would I pick?',
      options: ['Teleportation', 'Stopping time', 'Flying', 'Invisibility'],
      why: 'Teleportation. Travel without the queues.',
    },
    {
      q: 'Which seat do I choose on a plane?',
      options: ['Window', 'Aisle', 'Middle'],
      why: 'Window, to keep colouring in the world map.',
    },
    {
      q: 'Driver or co-pilot?',
      options: ['Driver, always', 'Co-pilot', 'Whoever is less tired'],
      why: 'Driver, always. I like to be in control.',
    },
    {
      q: 'Mountain bike or road bike?',
      options: ['Mountain bike (MTB)', 'Road bike'],
      why: 'MTB. Off the tarmac and up the mountain.',
    },
    {
      q: 'Cheesecake or cookies?',
      options: ['Cheesecake', 'Cookies'],
      why: 'Cheesecake. The sweet tooth has taste.',
    },
    {
      q: 'Giving gifts or receiving them?',
      options: ['Giving', 'Receiving'],
      why: 'Giving. Seeing the face when they open it is the best part.',
    },
  ] satisfies QuizQuestion[],
}
