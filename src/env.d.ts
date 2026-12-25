/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Google Analytics measurement ID; analytics stay off when unset. */
  readonly PUBLIC_GOOGLE_ANALYTICS_ID?: string
}

declare namespace App {
  interface Locals {
    /** Current post or Lab entry photos by number, set by its layout. */
    postPhotos?: Record<number, string[]>
  }
}
