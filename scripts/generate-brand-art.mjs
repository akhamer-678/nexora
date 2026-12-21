/**
 * NEXORA — Brand art generator
 * -----------------------------------------------------------------------------
 * Emits deterministic, code-authored SVG artwork into `public/art/`.
 *
 * Why: the studio's photography is not available to this build, and generated
 * raster imagery is not reliable here. Rather than ship broken <img> tags or
 * external placeholders, we compose abstract *architectural* art from primitives
 * (gradient ground, structural volumes, the brand grid and the gold hairline).
 *
 * Deterministic: the same seed always yields the same artwork (mulberry32 PRNG),
 * so builds are reproducible and nothing flickers between deploys.
 *
 * Two registers per space:
 *   - `before`  → a blueprint / wireframe  (our 3D vision)
 *   - `after`   → a rendered material study (the delivered reality)
 *   - `cover`   → an editorial portrait crop for cards
 *
 * Swap-in plan: when real photography arrives, overwrite the files in
 * `public/art/` (or repoint `ImageAsset.src`) — no component changes required.
 *
 * Run: node scripts/generate-brand-art.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'art')

/** Warm obsidian surfaces the compositions are built from. */
const INK = { deep: '#0A0A0A', base: '#0D0D0D', soft: '#141414', lift: '#1B1B1B', slate: '#222222' }
const GOLD = { DEFAULT: '#D4AF37', light: '#E5C158', dark: '#B8942A' }

/** FNV-1a — stable string seed. */
function hashSeed(input) {
  let h = 2166136261 >>> 0
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** mulberry32 — tiny, fast, deterministic PRNG. */
function prng(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const r2 = (n) => Math.round(n * 100) / 100
const pick = (rnd, min, max) => min + rnd() * (max - min)

/** The brand grid, drawn as hairlines. */
function grid(w, h, step, opacity) {
  const lines = []
  for (let x = step; x < w; x += step) {
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`)
  }
  for (let y = step; y < h; y += step) {
    lines.push(`<line x1="0" y1="${y}" x2="${w}" y2="${y}"/>`)
  }
  return `<g stroke="#F5F5F0" stroke-opacity="${opacity}" stroke-width="1">${lines.join('')}</g>`
}

function defs(w, h, rnd, { glow }) {
  const gx = r2(pick(rnd, 0.15, 0.85) * w)
  const gy = r2(pick(rnd, 0.05, 0.4) * h)
  return `<defs>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${INK.soft}"/>
      <stop offset="0.55" stop-color="${INK.base}"/>
      <stop offset="1" stop-color="${INK.deep}"/>
    </linearGradient>
    <radialGradient id="glow" cx="${gx}" cy="${gy}" r="${r2(Math.max(w, h) * 0.6)}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${GOLD.light}" stop-opacity="${glow}"/>
      <stop offset="1" stop-color="${GOLD.light}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F5F5F0" stop-opacity="0.10"/>
      <stop offset="1" stop-color="#F5F5F0" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.78">
      <stop offset="0.55" stop-color="#000000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.55"/>
    </radialGradient>
  </defs>`
}

/** Rendered material study — volumetric, lit, gold-accented. */
function renderComposition(w, h, rnd) {
  const horizon = r2(pick(rnd, 0.6, 0.78) * h)
  const shaftX = r2(pick(rnd, 0.1, 0.6) * w)
  const shaftW = r2(pick(rnd, 0.12, 0.26) * w)

  const volumes = Array.from({ length: 3 }, (_, i) => {
    const vw = pick(rnd, 0.16, 0.34) * w
    const vh = pick(rnd, 0.24, 0.5) * h
    const vx = pick(rnd, 0.05, 0.72) * w
    const vy = pick(rnd, 0.08, 0.42) * h
    const op = r2(0.28 + i * 0.12)
    return `<rect x="${r2(vx)}" y="${r2(vy)}" width="${r2(vw)}" height="${r2(vh)}" rx="2" fill="${INK.slate}" fill-opacity="${op}" stroke="${GOLD.DEFAULT}" stroke-opacity="0.14"/>`
  }).join('')

  return `
    <rect width="${w}" height="${h}" fill="url(#ground)"/>
    ${grid(w, h, Math.round(w / 12), 0.05)}
    <rect x="${shaftX}" y="0" width="${shaftW}" height="${h}" fill="url(#shaft)"/>
    <rect width="${w}" height="${horizon}" fill="#000000" fill-opacity="0.18"/>
    ${volumes}
    <line x1="0" y1="${horizon}" x2="${w}" y2="${horizon}" stroke="${GOLD.DEFAULT}" stroke-opacity="0.5"/>
    <rect x="${r2(w * 0.84)}" y="${r2(h * 0.08)}" width="14" height="14" transform="rotate(45 ${r2(w * 0.84 + 7)} ${r2(h * 0.08 + 7)})" fill="${GOLD.DEFAULT}"/>
    <rect width="${w}" height="${h}" fill="url(#vignette)"/>`
}

/** Blueprint register — the 3D vision. Stroked, measured, unfilled. */
function blueprintComposition(w, h, rnd) {
  const axisX = r2(pick(rnd, 0.36, 0.64) * w)
  const axisY = r2(pick(rnd, 0.36, 0.64) * h)

  const volumes = Array.from({ length: 3 }, () => {
    const vw = pick(rnd, 0.2, 0.4) * w
    const vh = pick(rnd, 0.22, 0.46) * h
    const vx = pick(rnd, 0.06, 0.6) * w
    const vy = pick(rnd, 0.1, 0.44) * h
    return `
      <rect x="${r2(vx)}" y="${r2(vy)}" width="${r2(vw)}" height="${r2(vh)}" fill="none" stroke="#F5F5F0" stroke-opacity="0.2"/>
      <rect x="${r2(vx + 12)}" y="${r2(vy + 12)}" width="${r2(vw - 24)}" height="${r2(vh - 24)}" fill="none" stroke="#F5F5F0" stroke-opacity="0.08" stroke-dasharray="4 6"/>`
  }).join('')

  const ticks = []
  for (let i = 1; i < 10; i += 1) {
    const x = (w / 10) * i
    ticks.push(`<line x1="${r2(x)}" y1="0" x2="${r2(x)}" y2="14"/>`)
  }
  for (let i = 1; i < 8; i += 1) {
    const y = (h / 8) * i
    ticks.push(`<line x1="0" y1="${r2(y)}" x2="14" y2="${r2(y)}"/>`)
  }

  return `
    <rect width="${w}" height="${h}" fill="#0B0B0B"/>
    ${grid(w, h, Math.round(w / 20), 0.045)}
    ${grid(w, h, Math.round(w / 5), 0.09)}
    ${volumes}
    <line x1="${axisX}" y1="0" x2="${axisX}" y2="${h}" stroke="${GOLD.DEFAULT}" stroke-opacity="0.5" stroke-dasharray="10 8"/>
    <line x1="0" y1="${axisY}" x2="${w}" y2="${axisY}" stroke="${GOLD.DEFAULT}" stroke-opacity="0.5" stroke-dasharray="10 8"/>
    <g stroke="${GOLD.DEFAULT}" stroke-opacity="0.7">${ticks.join('')}</g>
    <circle cx="${axisX}" cy="${axisY}" r="4" fill="none" stroke="${GOLD.DEFAULT}" stroke-opacity="0.8"/>
    <rect x="${r2(w * 0.09)}" y="${r2(h * 0.09)}" width="14" height="14" transform="rotate(45 ${r2(w * 0.09 + 7)} ${r2(h * 0.09 + 7)})" fill="${GOLD.DEFAULT}"/>`
}

/**
 * @param {string} seed
 * @param {'cover'|'before'|'after'} variant
 * @param {number} w
 * @param {number} h
 */
function artwork(seed, variant, w, h) {
  const rnd = prng(hashSeed(`${seed}:${variant}`))
  const blueprint = variant === 'before'
  const body = blueprint ? blueprintComposition(w, h, rnd) : renderComposition(w, h, rnd)
  const defsBlock = blueprint ? '' : defs(w, h, rnd, { glow: variant === 'after' ? 0.16 : 0.12 })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
  <title>${seed} — ${variant}</title>${defsBlock}
  ${body}
</svg>
`
}

/** Portrait card crops (1000x1300) + landscape comparison crops (1400x1000). */
const COVER = { w: 1000, h: 1300 }
const PANEL = { w: 1400, h: 1000 }

/** The spaces the artwork is authored for. Featured projects also get a pair. */
const SPACES = [
  { slug: 'aurum-tower', pair: true },
  { slug: 'maison-vela', pair: true },
  { slug: 'the-atrium-hotel', pair: false },
  { slug: 'souq-noor', pair: false },
  { slug: 'terra-pavilion', pair: false },
  { slug: 'atelier-noir', pair: false },
  // Studio/brand panels — used by the Home "philosophy" and CTA sections.
  { slug: 'studio-vision', pair: false },
  { slug: 'studio-craft', pair: false },
]

mkdirSync(OUT_DIR, { recursive: true })

let written = 0
for (const space of SPACES) {
  const files = [
    [`${space.slug}-cover.svg`, artwork(space.slug, 'cover', COVER.w, COVER.h)],
  ]
  if (space.pair) {
    files.push([`${space.slug}-before.svg`, artwork(space.slug, 'before', PANEL.w, PANEL.h)])
    files.push([`${space.slug}-after.svg`, artwork(space.slug, 'after', PANEL.w, PANEL.h)])
  }
  for (const [name, svg] of files) {
    writeFileSync(join(OUT_DIR, name), svg, 'utf8')
    written += 1
  }
}

console.log(`Wrote ${written} brand art files to public/art/`)
