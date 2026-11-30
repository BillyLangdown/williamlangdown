import { currentConsent } from '@/lib/consent'

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? ''

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
    dataLayer: unknown[]
  }
}

/** Sends an event only if analytics is allowed. Otherwise the event is dropped,
    not held for later. */
export function gtagEvent(action: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return
  if (!currentConsent()?.analytics || typeof window.gtag !== 'function') return
  window.gtag('event', action, params)
}
