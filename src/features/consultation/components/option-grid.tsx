'use client'

import { Check } from 'lucide-react'

import { useLocale } from '@/core/i18n/locale-provider'
import { cn } from '@/lib/utils/cn'

import type { SelectOption } from '../types'

interface OptionGridProps<T extends string> {
  readonly options: readonly SelectOption<T>[]
  /** True for multi-select (checkbox semantics); false for single-select (radio). */
  readonly multiple?: boolean
  readonly selected: readonly T[]
  readonly onSelect: (value: T) => void
  readonly describedBy?: string
}

/**
 * Touch-first answer grid for the wizard's `single` / `multi` steps.
 * Uses native buttons with correct ARIA roles so keyboard and screen readers work
 * without any custom key handling; the brand's rotated diamond marks the choice.
 * Generic over the answer id union, so each step's handler is typed to its own
 * values and the wizard needs no casts.
 */
export function OptionGrid<T extends string>({
  options,
  multiple = false,
  selected,
  onSelect,
  describedBy,
}: OptionGridProps<T>) {
  const { locale } = useLocale()

  return (
    <div
      role={multiple ? 'group' : 'radiogroup'}
      aria-describedby={describedBy}
      className="grid gap-3 sm:grid-cols-2"
    >
      {options.map((option) => {
        const isSelected = selected.includes(option.value)

        return (
          <button
            key={option.value}
            type="button"
            role={multiple ? 'checkbox' : 'radio'}
            aria-checked={isSelected}
            onClick={() => onSelect(option.value)}
            className={cn(
              'tap-target flex items-start gap-3 rounded-md border p-4 text-start transition-colors duration-300 ease-architectural focus-visible:outline-none',
              isSelected
                ? 'border-gold/60 bg-gold/10 text-alabaster'
                : 'border-hairline bg-surface/40 text-alabaster/80 hover:border-gold/30',
            )}
          >
            {multiple && (
              <span
                aria-hidden="true"
                className={cn(
                  'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-xs border transition-colors',
                  isSelected ? 'border-gold bg-gold text-obsidian' : 'border-muted-dark',
                )}
              >
                {isSelected && <Check className="h-3 w-3" />}
              </span>
            )}

            <span className="flex flex-col gap-1">
              <span className="text-sm leading-snug">{option.label[locale]}</span>
              {option.helper && (
                <span className="text-[0.7rem] leading-relaxed text-muted">
                  {option.helper[locale]}
                </span>
              )}
            </span>

            {!multiple && (
              <span
                aria-hidden="true"
                className={cn(
                  'ms-auto mt-1 h-2.5 w-2.5 shrink-0 rotate-45 border transition-colors',
                  isSelected ? 'border-gold bg-gold' : 'border-muted-dark',
                )}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
