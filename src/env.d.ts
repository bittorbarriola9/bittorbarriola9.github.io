/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Google Analytics measurement ID; analytics stay off when unset. */
  readonly PUBLIC_GOOGLE_ANALYTICS_ID?: string
}

declare namespace App {
  interface Locals {
    /** Current blog post photos by number, set by BlogPostLayout. */
    postPhotos?: Record<number, string[]>
  }
}
