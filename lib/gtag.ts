import { currentConsent } from '@/lib/consent'

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? ''

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
    dataLayer: unknown[]
  }
}

/** Sends an event only with the matching consent: Google Ads conversions need
    advertising, everything else needs analytics. Without it the event is
    dropped, not held for later. */
export function gtagEvent(action: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return
  const consent = currentConsent()
  const allowed = action === 'conversion' ? consent?.advertising : consent?.analytics
  if (!allowed || typeof window.gtag !== 'function') return
  window.gtag('event', action, params)
}
