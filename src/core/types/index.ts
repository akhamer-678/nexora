/**
 * NEXORA — Global domain primitives.
 * Cross-cutting types shared by every feature module.
 */

/** Supported locales. */
export type Locale = 'en' | 'ar'

/** Writing direction derived from the active locale. */
export type Direction = 'ltr' | 'rtl'

/** A string that exists in every supported locale. */
export interface LocalizedText {
  readonly en: string
  readonly ar: string
}

/** A list of strings that exists in every supported locale. */
export interface LocalizedList {
  readonly en: readonly string[]
  readonly ar: readonly string[]
}

export type Nullable<T> = T | null
export type Maybe<T> = T | undefined

/** Lifecycle of any async data request surfaced to the UI. */
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error'

/** Discriminated result for repository operations that can fail. */
export type Result<T, E = Error> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E }

/** A navigation destination. */
export interface NavItem {
  readonly label: LocalizedText
  readonly href: string
  readonly description?: LocalizedText
}

/** A labelled group of navigation destinations (used by the footer / drawer). */
export interface NavGroup {
  readonly label: LocalizedText
  readonly items: readonly NavItem[]
}

export type CtaVariant = 'primary' | 'secondary' | 'ghost'

/** A call-to-action descriptor. */
export interface CtaConfig {
  readonly label: LocalizedText
  readonly href: string
  readonly variant?: CtaVariant
}

export type SocialIcon = 'instagram' | 'linkedin' | 'behance' | 'pinterest' | 'youtube'

export interface SocialLink {
  readonly label: string
  readonly href: string
  readonly icon: SocialIcon
}

/** A raster/vector asset with localized alt text and intrinsic dimensions. */
export interface ImageAsset {
  readonly src: string
  readonly alt: LocalizedText
  readonly width: number
  readonly height: number
  /** Base64 LQIP used as `placeholder="blur"` for instant perceived load. */
  readonly blurDataUrl?: string
}

/** A physical location, localized for display. */
export interface GeoLocation {
  readonly city: LocalizedText
  readonly country: LocalizedText
}
