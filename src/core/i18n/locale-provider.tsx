'use client'

import { createContext, useContext, useMemo, type ReactNode } from 'react'
import type { Direction, Locale } from '@/core/types'
import type { Dictionary } from './types'

interface LocaleContextValue {
  readonly locale: Locale
  readonly direction: Direction
  readonly dictionary: Dictionary
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

interface LocaleProviderProps {
  readonly locale: Locale
  readonly direction: Direction
  readonly dictionary: Dictionary
  readonly children: ReactNode
}

/**
 * Bridges the server-resolved locale dictionary into the client tree so any
 * client component can localize itself without re-fetching or prop-drilling.
 */
export function LocaleProvider({ locale, direction, dictionary, children }: LocaleProviderProps) {
  const value = useMemo<LocaleContextValue>(
    () => ({ locale, direction, dictionary }),
    [locale, direction, dictionary],
  )
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale() must be used within a <LocaleProvider>.')
  }
  return context
}

export function useDictionary(): Dictionary {
  return useLocale().dictionary
}
