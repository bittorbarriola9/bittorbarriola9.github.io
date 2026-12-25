/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/ and blog posts in src/content/blog/.
 * Set your domain as `site` in astro.config.ts.
 */

export const SITE = {
  /** Your name; used as the site title. */
  title: 'Bittor Barriola',
  description:
    'Mechanical engineer by diploma, IT Product Owner by job title, and full-time tech addict. Personal site built with Astro & Tailwind CSS.',
  /** Default author on posts and in feeds. */
  author: 'Bittor Barriola Artieda',
  jobTitle: 'IT Product Owner',
  /** Letter in the header badge. */
  monogram: 'B',
  /** Letters on generated share images. */
  ogMonogram: 'BB',
  lang: 'en',
  /** "Source" link in the footer; empty string hides it. */
  sourceUrl: 'https://github.com/bittorbarriola9/bittorbarriola9.github.io',
}

export const LINKS = {
  email: 'mailto:bittorbarriola9@gmail.com',
  whatsapp: 'https://wa.me/bittorbarriola9',
  github: 'https://github.com/bittorbarriola9',
  linkedin: 'https://www.linkedin.com/in/bittorbarriolaartieda',
  instagram: 'https://instagram.com/bittorbarriola9',
  tiktok: 'https://tiktok.com/@bittorbarriola9',
  facebook: 'https://facebook.com/bittorbarriola9',
  x: 'https://x.com/bittorbarriola9',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [
  { label: 'GitHub', href: LINKS.github },
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'Instagram', href: LINKS.instagram },
  { label: 'TikTok', href: LINKS.tiktok },
  { label: 'Facebook', href: LINKS.facebook },
  { label: 'X', href: LINKS.x },
]

export const NAV = [
  { label: 'About', href: '/about/' },
  { label: 'Journey', href: '/journey/' },
  { label: 'Journal', href: '/blog/' },
  { label: 'Lab', href: '/lab/' },
]

export const PAGES = {
  about: {
    title: 'About',
    description:
      'Mechanical engineer, IT Product Owner, tech enthusiast & sports junkie.',
  },
  journey: {
    title: 'Journey',
    description:
      'My path across IT product & software engineering, mechanical engineering studies, and competitive football, futsal, and pelota.',
  },
  blog: {
    title: 'Journal',
    description:
      'Notes on tech, AI, product, side projects, and sports stories.',
  },
  lab: {
    title: 'Lab',
    description:
      'My experiments outside the day job: recipes from the kitchen, things I build with my hands, and small apps.',
  },
}

/** Labels for the `category` field of recipes. */
export const LAB_CATEGORIES = {
  starter: { label: 'Entrante' },
  main: { label: 'Principal' },
  dessert: { label: 'Postre' },
  other: { label: 'Otros' },
} as const

/** Labels for the `kind` field of Lab entries. */
export const LAB_KINDS = {
  recipe: { label: 'Recipe', plural: 'Recipes', icon: 'utensils' },
  build: { label: 'Build', plural: 'Builds', icon: 'layers' },
  app: { label: 'App', plural: 'Apps', icon: 'terminal' },
  other: { label: 'Experiment', plural: 'Experiments', icon: 'spark' },
} as const
