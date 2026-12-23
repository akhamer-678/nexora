/**
 * NEXORA — Open Graph cover generator
 * -----------------------------------------------------------------------------
 * Deterministically renders the 1200×630 social preview from an inline SVG and
 * writes it to `public/og/nexora-cover.jpg`. The composition is built around a
 * single, scannable message: a clear headline ("OUR VISION. OUR SIGNATURE."),
 * a supporting line, and an explicit call to action ("Book a Free Consultation")
 * — the two signals social crawlers look for to make the card clickable.
 *
 * Run with: `node scripts/generate-og-image.mjs`
 * Fonts resolve through fontconfig (librsvg/pango); the stack falls back
 * gracefully across the serif/sans families available in the build image.
 */
import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT = resolve(__dirname, '../public/og/nexora-cover.jpg')

const SERIF = 'Liberation Serif, Nimbus Roman, DejaVu Serif, serif'
const SANS = 'Lato, DejaVu Sans, Liberation Sans, sans-serif'

const GOLD = '#D4AF37'
const GOLD_LIGHT = '#E5C158'
const GOLD_DEEP = '#B8942A'
const INK = '#0D0D0D'
const CREAM = '#F5F3EF'

const svg = /* xml */ `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="bg" cx="42%" cy="30%" r="90%">
      <stop offset="0%" stop-color="#181818"/>
      <stop offset="55%" stop-color="#0E0E0E"/>
      <stop offset="100%" stop-color="#060606"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${GOLD_LIGHT}"/>
      <stop offset="52%" stop-color="${GOLD}"/>
      <stop offset="100%" stop-color="${GOLD_DEEP}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${GOLD}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="#FFFFFF" fill-opacity="0.035"/>
    </pattern>
  </defs>

  <!-- Canvas -->
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>

  <!-- Soft gold aura behind the emblem -->
  <circle cx="1000" cy="200" r="300" fill="url(#glow)"/>

  <!-- Hairline frame -->
  <rect x="26" y="26" width="1148" height="578" rx="10" fill="none"
        stroke="url(#gold)" stroke-opacity="0.28" stroke-width="1.5"/>

  <!-- Right-hand architecture motif: an arch + faint monogram -->
  <g transform="translate(852 132)" fill="none" stroke="url(#gold)" stroke-opacity="0.32">
    <path d="M0 340 V160 A150 150 0 0 1 300 160 V340" stroke-width="2"/>
    <path d="M20 340 V168 A130 130 0 0 1 280 168 V340" stroke-width="1" stroke-opacity="0.5"/>
  </g>
  <g transform="translate(925 196)" stroke="url(#gold)" stroke-opacity="0.16" fill="none">
    <path d="M0 200 V0 L150 200 V0" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
  </g>

  <!-- Brand row -->
  <g transform="translate(96 78)">
    <rect x="0" y="0" width="46" height="46" rx="9" fill="none" stroke="url(#gold)" stroke-width="1.6"/>
    <path d="M13 34 V12 L33 34 V12" fill="none" stroke="url(#gold)" stroke-width="2.4"
          stroke-linejoin="round" stroke-linecap="round"/>
    <text x="68" y="33" font-family="${SANS}" font-size="21" font-weight="700"
          letter-spacing="9" fill="url(#gold)">NEXORA</text>
  </g>
  <text x="1100" y="112" text-anchor="end" font-family="${SANS}" font-size="15"
        letter-spacing="5" fill="#8C8C8C">INTERIOR · ARCHITECTURE · TURNKEY</text>

  <!-- Eyebrow -->
  <text x="98" y="236" font-family="${SANS}" font-size="18" font-weight="600"
        letter-spacing="8" fill="url(#gold)">LUXURY DESIGN STUDIO — CAIRO</text>

  <!-- Headline -->
  <text x="94" y="336" font-family="${SERIF}" font-size="84" letter-spacing="1"
        fill="${CREAM}">OUR VISION.</text>
  <text x="94" y="428" font-family="${SERIF}" font-size="84" letter-spacing="1"
        fill="${CREAM}">OUR SIGNATURE.</text>

  <!-- Supporting line -->
  <text x="98" y="484" font-family="${SANS}" font-size="22"
        fill="#B4B4B4">From concept to turnkey delivery — designed, built, furnished.</text>

  <!-- Call to action -->
  <g transform="translate(98 512)">
    <rect x="0" y="0" width="384" height="70" rx="35" fill="url(#gold)"/>
    <text x="38" y="44" font-family="${SANS}" font-size="24" font-weight="700"
          fill="${INK}">Book a Free Consultation</text>
    <g stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M330 27 H356"/>
      <path d="M346 18 L356 27 L346 36"/>
    </g>
  </g>

  <!-- Footer domain -->
  <text x="1100" y="588" text-anchor="end" font-family="${SANS}" font-size="17"
        letter-spacing="2" fill="#7C7C7C">www.nexora.studio</text>
</svg>
`

await mkdir(dirname(OUT), { recursive: true })

const info = await sharp(Buffer.from(svg))
  .jpeg({ quality: 84, chromaSubsampling: '4:4:4', mozjpeg: true })
  .toFile(OUT)

console.log(`og:image written → ${OUT} (${info.width}×${info.height}, ${info.size} bytes)`)
