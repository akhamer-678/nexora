import type { Config } from 'tailwindcss'
import {
  nexoraBackgrounds,
  nexoraColors,
  nexoraEase,
  nexoraFontFamilies,
  nexoraLetterSpacing,
  nexoraRadius,
  nexoraScreens,
  nexoraShadows,
  nexoraZIndex,
} from './src/core/design/tokens'

/**
 * NEXORA — Tailwind configuration
 * -----------------------------------------------------------------------------
 * Tailwind v4 is CSS-first (`@theme`), but this project keeps a typed JS config as
 * the canonical token surface and opts in via `@config` in `src/app/globals.css`.
 * All values are imported from `src/core/design/tokens.ts` — never inlined here.
 */
const config: Config = {
  // Explicit sources keep the scanner deterministic in a large app.
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    // Mobile-first breakpoints. `xs` (375px) is the design baseline.
    screens: nexoraScreens,
    extend: {
      colors: nexoraColors,
      fontFamily: nexoraFontFamilies,
      borderRadius: nexoraRadius,
      boxShadow: nexoraShadows,
      letterSpacing: nexoraLetterSpacing,
      backgroundImage: nexoraBackgrounds,
      zIndex: nexoraZIndex,
      transitionTimingFunction: nexoraEase,
      keyframes: {
        'nexora-sheen': {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        'nexora-pulse': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.9' },
        },
        'nexora-marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        sheen: 'nexora-sheen 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'nexora-pulse': 'nexora-pulse 2.4s ease-in-out infinite',
        marquee: 'nexora-marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
