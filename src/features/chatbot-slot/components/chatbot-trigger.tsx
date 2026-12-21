'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Send, Sparkles, X } from 'lucide-react'

import { DURATION, EASE } from '@/core/design/motion'
import { useDictionary } from '@/core/i18n/locale-provider'
import { cn } from '@/lib/utils/cn'

import { useChatbot } from '../hooks/use-chatbot'

/**
 * Decoupled AI Architectural Consultant slot.
 * Phase 1 ships an honest, non-functional shell: floating action button plus a
 * bottom-sheet (mobile) / anchored card (desktop) placeholder. It depends only on
 * `useChatbot()`, so wiring the streaming backend later never touches this UI.
 */
export function ChatbotTrigger() {
  const dictionary = useDictionary()
  const { open, availability, toggleChat, closeChat } = useChatbot()
  const isComingSoon = availability === 'coming-soon'

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            key="chatbot-panel"
            role="dialog"
            aria-label={dictionary.chat.title}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: DURATION.fast, ease: EASE.ARCHITECTURAL }}
            className={cn(
              'glass fixed z-sheet flex flex-col overflow-hidden border border-gold/15 shadow-elevated',
              // Mobile: bottom sheet.
              'inset-x-0 bottom-0 rounded-t-xl',
              // Desktop: card anchored above the FAB.
              'lg:inset-x-auto lg:end-8 lg:bottom-28 lg:w-[22rem] lg:rounded-xl',
            )}
            style={{ paddingBottom: 'var(--safe-bottom)' }}
          >
            <header className="flex items-start justify-between gap-4 border-b border-hairline p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-pill bg-gold/15 text-gold">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm tracking-wide text-alabaster">
                    {dictionary.chat.title}
                  </p>
                  <p className="text-[0.7rem] tracking-wide text-muted">{dictionary.chat.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeChat}
                aria-label={dictionary.actions.closeMenu}
                className="tap-target -me-1 inline-flex items-center justify-center rounded-pill text-muted transition-colors hover:text-alabaster"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="space-y-3 p-5">
              <p className="max-w-[85%] rounded-lg rounded-ss-xs bg-surface px-4 py-3 text-sm leading-relaxed text-alabaster/90">
                {dictionary.chat.greeting}
              </p>
              {isComingSoon && (
                <p className="flex items-center gap-2 text-xs tracking-wide text-gold/80">
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                  {dictionary.chat.comingSoon}
                </p>
              )}
            </div>

            <form
              className="flex items-center gap-2 border-t border-hairline p-4"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                type="text"
                disabled
                placeholder={dictionary.chat.placeholder}
                className="tap-target h-11 flex-1 rounded-pill border border-hairline bg-obsidian/60 px-4 text-sm text-alabaster placeholder:text-muted-dark focus-visible:outline-none disabled:cursor-not-allowed"
              />
              <button
                type="submit"
                disabled
                aria-label={dictionary.actions.sendMessage}
                className="tap-target grid h-11 w-11 shrink-0 place-items-center rounded-pill bg-gold/20 text-gold disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="directional-icon h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={toggleChat}
        aria-label={dictionary.chat.trigger}
        aria-expanded={open}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: DURATION.base, ease: EASE.ARCHITECTURAL, delay: 0.6 }}
        className={cn(
          'fixed end-4 z-fab grid h-14 w-14 place-items-center rounded-pill text-obsidian shadow-gold transition-colors',
          'bottom-[calc(var(--bottom-bar-h)+var(--safe-bottom)+0.75rem)] lg:end-8 lg:bottom-8',
          open ? 'bg-gold-light' : 'bg-gold hover:bg-gold-light',
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="sparkles"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  )
}
