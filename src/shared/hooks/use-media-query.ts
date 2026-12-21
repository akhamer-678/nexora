'use client'

import { useEffect, useState } from 'react'

/**
 * SSR-safe media query subscription.
 * Used to gate desktop-only effects (parallax, cursor followers) so low-power
 * phones keep a 60fps scroll, and to switch tap vs. hover affordances.
 * Always returns `false` on the server — the client corrects on mount.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const list = window.matchMedia(query)
    const onChange = () => setMatches(list.matches)
    onChange()
    list.addEventListener('change', onChange)
    return () => list.removeEventListener('change', onChange)
  }, [query])

  return matches
}
