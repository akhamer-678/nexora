/**
 * NEXORA — Design Tokens
 * -----------------------------------------------------------------------------
 * Single source of truth for the brand's visual language.
 *
 * This module is intentionally framework-agnostic (plain objects, no imports) so
 * that it can be consumed by:
 *   - `tailwind.config.ts`   → generates the utility classes
 *   - runtime code            → motion presets, JSON-LD, meta `themeColor`, charts
 *
 * IMPORTANT: never hard-code brand values anywhere else. Import from here.
 */

/** Brand palette — Deep Matte Obsidian, Smoked Glass, Champagne Gold, Alabaster. */
export const nexoraColors = {
  /** Deep matte obsidian — the primary canvas. */
  obsidian: {
    DEFAULT: '#0D0D0D',
    deep: '#0A0A0A',
    soft: '#141414',
  },
  /** Smoked glass / dark slate surfaces. */
  surface: {
    DEFAULT: '#1C1C1C',
    elevated: '#232323',
    glass: 'rgba(28, 28, 28, 0.55)',
  },
  /** Champagne gold / brushed brass accents. */
  gold: {
    DEFAULT: '#D4AF37',
    light: '#E5C158',
    dark: '#B8942A',
    glow: 'rgba(212, 175, 55, 0.28)',
    hairline: 'rgba(212, 175, 55, 0.18)',
  },
  /** Off-white alabaster — primary text. */
  alabaster: {
    DEFAULT: '#F5F5F0',
    dim: '#D9D9D1',
  },
  /** Muted warm gray — secondary text. */
  muted: {
    DEFAULT: '#9E9E9E',
    dark: '#6B6B6B',
  },
  /** Neutral hairline for separators. */
  hairline: 'rgba(245, 245, 240, 0.08)',
}

/** Geometric sans + high-contrast display pairing, resolved per-locale in CSS. */
export const nexoraFontFamilies = {
  /** Locale-aware display family (Cinzel for EN, Amiri for AR). */
  display: ['var(--font-display)', 'Cinzel', 'Cormorant Garamond', 'serif'],
  /** Locale-aware body family (Plus Jakarta Sans EN, IBM Plex Sans Arabic AR). */
  body: [
    'var(--font-body)',
    'Plus Jakarta Sans',
    'IBM Plex Sans Arabic',
    'system-ui',
    'sans-serif',
  ],
  cinzel: ['var(--font-cinzel)', 'Cinzel', 'serif'],
  cormorant: ['var(--font-cormorant)', 'Cormorant Garamond', 'serif'],
  jakarta: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'sans-serif'],
  amiri: ['var(--font-amiri)', 'Amiri', 'serif'],
  cairo: ['var(--font-cairo)', 'Cairo', 'sans-serif'],
  plex: ['var(--font-plex-arabic)', 'IBM Plex Sans Arabic', 'sans-serif'],
}

/** Mobile-first breakpoints. `xs` is the design baseline (iPhone SE / 375px). */
export const nexoraScreens = {
  xs: '375px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  '3xl': '1920px',
}

export const nexoraRadius = {
  xs: '4px',
  sm: '8px',
  md: '14px',
  lg: '20px',
  xl: '28px',
  pill: '999px',
}

export const nexoraShadows = {
  soft: '0 18px 40px -24px rgba(0, 0, 0, 0.85)',
  elevated: '0 28px 80px -32px rgba(0, 0, 0, 0.92)',
  gold: '0 0 0 1px rgba(212, 175, 55, 0.22), 0 24px 60px -30px rgba(212, 175, 55, 0.35)',
}

export const nexoraLetterSpacing = {
  luxe: '0.18em',
  wide: '0.08em',
  tighter: '-0.02em',
}

export const nexoraEase = {
  /** Weighted, architectural ease-out. */
  architectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
  /** Precise, symmetric in/out. */
  precise: 'cubic-bezier(0.65, 0, 0.35, 1)',
  /** Signature reveal curve. */
  signature: 'cubic-bezier(0.16, 1, 0.3, 1)',
}

export const nexoraDuration = {
  fast: '180ms',
  base: '320ms',
  slow: '560ms',
  cinematic: '900ms',
}

export const nexoraZIndex = {
  base: 0,
  header: 40,
  drawer: 60,
  fab: 70,
  sheet: 80,
  preloader: 100,
}

export const nexoraBackgrounds = {
  'gold-line': 'linear-gradient(120deg, #E5C158 0%, #D4AF37 55%, #B8942A 100%)',
  'obsidian-fade':
    'linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(13,13,13,0.75) 55%, #0D0D0D 100%)',
}
