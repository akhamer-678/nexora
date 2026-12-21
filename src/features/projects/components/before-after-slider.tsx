'use client'

import Image from 'next/image'
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ChevronsLeftRight } from 'lucide-react'

import { useLocale } from '@/core/i18n/locale-provider'
import type { BeforeAfterPair } from '@/features/projects/types'
import { cn } from '@/lib/utils/cn'

interface BeforeAfterSliderProps {
  readonly pair: BeforeAfterPair
  /** Localized "Before" / "vision" label. */
  readonly beforeLabel: string
  /** Localized "After" / "delivered" label. */
  readonly afterLabel: string
  readonly className?: string
}

const clamp = (value: number) => Math.min(100, Math.max(0, value))

/**
 * Touch-first Before/After comparison.
 * Drag anywhere on the frame (or use the handle) to wipe between our 3D vision
 * and the delivered reality. Pointer Events cover mouse + touch + pen with one
 * code path; the divider and the clip mask both flip for RTL layouts.
 */
export function BeforeAfterSlider({
  pair,
  beforeLabel,
  afterLabel,
  className,
}: BeforeAfterSliderProps) {
  const { locale } = useLocale()
  const isRtl = locale === 'ar'
  const containerRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)
  const [percent, setPercent] = useState(50)

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.width === 0) return
      const ratio = isRtl ? (rect.right - clientX) / rect.width : (clientX - rect.left) / rect.width
      setPercent(clamp(ratio * 100))
    },
    [isRtl],
  )

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    updateFromClientX(event.clientX)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    updateFromClientX(event.clientX)
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2
    if (event.key === 'ArrowLeft') {
      setPercent((value) => clamp(isRtl ? value + step : value - step))
    } else if (event.key === 'ArrowRight') {
      setPercent((value) => clamp(isRtl ? value - step : value + step))
    } else if (event.key === 'Home') {
      setPercent(0)
    } else if (event.key === 'End') {
      setPercent(100)
    } else {
      return
    }
    event.preventDefault()
  }

  // Physical positioning is used for the divider so the mask and the handle stay
  // pixel-aligned; the reading direction only changes which edge is anchored.
  const dividerStyle = isRtl ? { right: `${percent}%` } : { left: `${percent}%` }
  const handleStyle = isRtl
    ? { right: `${percent}%`, transform: 'translate(50%, -50%)' }
    : { left: `${percent}%`, transform: 'translate(-50%, -50%)' }
  const beforeClip = isRtl
    ? `inset(0 0 0 ${100 - percent}%)`
    : `inset(0 ${100 - percent}% 0 0)`

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative aspect-[7/5] w-full touch-none overflow-hidden rounded-lg border border-hairline bg-obsidian select-none',
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Delivered reality (base layer). */}
      <Image
        src={pair.after.src}
        alt={pair.after.alt[locale]}
        fill
        unoptimized
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="object-cover"
      />

      {/* Our 3D vision (clipped overlay). */}
      <div className="absolute inset-0" style={{ clipPath: beforeClip }}>
        <Image
          src={pair.before.src}
          alt={pair.before.alt[locale]}
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
      </div>

      <span className="absolute start-4 top-4 rounded-pill bg-obsidian/70 px-3 py-1 text-[0.6rem] font-semibold tracking-luxe text-alabaster uppercase backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="absolute end-4 top-4 rounded-pill bg-obsidian/70 px-3 py-1 text-[0.6rem] font-semibold tracking-luxe text-gold uppercase backdrop-blur-sm">
        {afterLabel}
      </span>

      {/* Divider + drag handle. */}
      <div className="pointer-events-none absolute inset-y-0 w-px bg-gold/80" style={dividerStyle} />
      <div
        role="slider"
        tabIndex={0}
        aria-label={`${beforeLabel} / ${afterLabel}`}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-valuetext={`${Math.round(percent)}%`}
        onKeyDown={handleKeyDown}
        style={handleStyle}
        className="tap-target absolute top-1/2 flex items-center justify-center rounded-pill border border-gold/60 bg-obsidian/80 text-gold shadow-gold backdrop-blur-sm focus-visible:outline-none"
      >
        <ChevronsLeftRight className="h-5 w-5" aria-hidden="true" />
      </div>
    </div>
  )
}
