'use client'

import { useCallback, useState } from 'react'

import type { ChatbotAvailability } from '../types'

export interface ChatbotController {
  readonly open: boolean
  readonly availability: ChatbotAvailability
  readonly openChat: () => void
  readonly closeChat: () => void
  readonly toggleChat: () => void
}

/**
 * Phase-1 controller for the AI consultant slot.
 * Every capability the trigger/panel needs sits behind this hook. When Phase 2
 * lands a streaming `ChatbotService`, only this hook changes — the UI stays put.
 */
export function useChatbot(): ChatbotController {
  const [open, setOpen] = useState(false)
  const availability: ChatbotAvailability = 'coming-soon'

  const openChat = useCallback(() => setOpen(true), [])
  const closeChat = useCallback(() => setOpen(false), [])
  const toggleChat = useCallback(() => setOpen((current) => !current), [])

  return { open, availability, openChat, closeChat, toggleChat }
}
