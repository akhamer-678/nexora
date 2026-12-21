'use client'

import { useEffect, useState } from 'react'

/**
 * Returns true once the window has scrolled past `threshold`.
 * Drives the header's glass/transparent state. Passive listener, throttled by the
 * browser's scroll coalescing — no rAF bookkeeping needed.
 */
export function useScrolled(threshold = 8): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}
