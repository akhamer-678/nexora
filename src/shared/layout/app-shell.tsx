import type { ReactNode } from 'react'

import type { Locale } from '@/core/types'
import { ChatbotTrigger } from '@/features/chatbot-slot/components/chatbot-trigger'
import { MobileTabBar } from '@/shared/layout/mobile-tab-bar'
import { SiteFooter } from '@/shared/layout/site-footer'
import { SiteHeader } from '@/shared/layout/site-header'

interface AppShellProps {
  readonly locale: Locale
  readonly children: ReactNode
}

/**
 * Application chrome shared by every route.
 * A server component: the footer renders on the server while the header, drawer,
 * tab bar and chatbot FAB remain interactive client islands.
 * `pb-mobile-bar` reserves space so routed content always clears the fixed tab bar.
 */
export function AppShell({ locale, children }: AppShellProps) {
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col pb-mobile-bar lg:pb-0">
        {children}
        <SiteFooter locale={locale} />
      </div>
      <MobileTabBar />
      <ChatbotTrigger />
    </>
  )
}
