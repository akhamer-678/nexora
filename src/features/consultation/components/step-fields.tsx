'use client'

import { useDictionary } from '@/core/i18n/locale-provider'
import { cn } from '@/lib/utils/cn'

import type { ConsultationDraft } from '../types'

/** Stable id so inputs can point their `aria-describedby` at their own error. */
export function errorId(field: keyof ConsultationDraft): string {
  return `consultation-${field}-error`
}

const LABEL_CLASS = 'block text-[0.7rem] tracking-wide text-muted'

function controlClass(invalid: boolean): string {
  return cn(
    'tap-target h-12 w-full rounded-md border bg-obsidian/60 px-4 text-sm text-alabaster transition-colors placeholder:text-muted-dark focus-visible:outline-none',
    invalid ? 'border-gold/60' : 'border-hairline focus:border-gold/40',
  )
}

export function FieldError({ id, message }: { readonly id: string; readonly message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 flex items-center gap-2 text-[0.7rem] text-gold-light">
      <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" aria-hidden="true" />
      {message}
    </p>
  )
}

interface AreaFieldProps {
  readonly value: number | null
  readonly error?: string
  readonly onChange: (value: number | null) => void
}

/** Free-numeric step with the localized unit pinned inside the field. */
export function AreaField({ value, error, onChange }: AreaFieldProps) {
  const dictionary = useDictionary()

  return (
    <div>
      <label htmlFor="consultation-area" className={LABEL_CLASS}>
        {dictionary.common.area} ({dictionary.consultation.areaUnit})
      </label>
      <div className="relative mt-2">
        <input
          id="consultation-area"
          type="number"
          inputMode="numeric"
          min={1}
          value={value ?? ''}
          onChange={(event) => {
            const raw = event.target.value
            onChange(raw === '' ? null : Number(raw))
          }}
          placeholder={dictionary.consultation.areaPlaceholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId('areaSqm') : undefined}
          className={cn(controlClass(Boolean(error)), 'pe-16')}
        />
        <span className="pointer-events-none absolute inset-y-0 end-4 flex items-center text-sm text-muted">
          {dictionary.consultation.areaUnit}
        </span>
      </div>
      <FieldError id={errorId('areaSqm')} message={error} />
    </div>
  )
}

interface ContactFieldsProps {
  readonly draft: ConsultationDraft
  readonly errors: Partial<Record<keyof ConsultationDraft, string>>
  readonly patch: (patch: Partial<ConsultationDraft>) => void
}

/** Final step: the three contact essentials plus an optional free-text note. */
export function ContactFields({ draft, errors, patch }: ContactFieldsProps) {
  const dictionary = useDictionary()
  const fields = dictionary.consultation.fields

  return (
    <div className="flex flex-col gap-5">
      <div>
        <label htmlFor="consultation-fullName" className={LABEL_CLASS}>
          {fields.fullName}
        </label>
        <input
          id="consultation-fullName"
          type="text"
          autoComplete="name"
          value={draft.fullName}
          onChange={(event) => patch({ fullName: event.target.value })}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? errorId('fullName') : undefined}
          className={cn(controlClass(Boolean(errors.fullName)), 'mt-2')}
        />
        <FieldError id={errorId('fullName')} message={errors.fullName} />
      </div>

      <div>
        <label htmlFor="consultation-email" className={LABEL_CLASS}>
          {fields.email}
        </label>
        <input
          id="consultation-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={draft.email}
          onChange={(event) => patch({ email: event.target.value })}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? errorId('email') : undefined}
          className={cn(controlClass(Boolean(errors.email)), 'mt-2')}
        />
        <FieldError id={errorId('email')} message={errors.email} />
      </div>

      <div>
        <label htmlFor="consultation-phone" className={LABEL_CLASS}>
          {fields.phone}
        </label>
        <input
          id="consultation-phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          value={draft.phone}
          onChange={(event) => patch({ phone: event.target.value })}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? errorId('phone') : undefined}
          className={cn(controlClass(Boolean(errors.phone)), 'mt-2')}
        />
        <FieldError id={errorId('phone')} message={errors.phone} />
      </div>

      <div>
        <label htmlFor="consultation-message" className={LABEL_CLASS}>
          {fields.message}{' '}
          <span className="text-muted-dark">({dictionary.consultation.optional})</span>
        </label>
        <textarea
          id="consultation-message"
          rows={4}
          value={draft.message}
          onChange={(event) => patch({ message: event.target.value })}
          className={cn(controlClass(false), 'h-auto min-h-28 resize-y py-3')}
        />
      </div>
    </div>
  )
}
