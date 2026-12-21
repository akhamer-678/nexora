'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

const getSnapshot = () => String(new Date().getFullYear())

/** Server/base snapshot stays empty so the value is never read during prerender. */
const getServerSnapshot = () => ''

/**
 * Renders the current year as a tiny client island.
 * Uses `useSyncExternalStore` so the (unstable) clock is read only on the client —
 * no effect setState, no prerender-time `Date` read, footer stays fully static.
 */
export function CurrentYear() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
