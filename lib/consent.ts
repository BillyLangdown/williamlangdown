/* The visitor's choice about optional technologies, and the only code that
   loads Google's tag. Nothing from Google Analytics is requested until it is
   allowed (DESIGN_PATTERNS.md and
   the privacy policy). reCAPTCHA is separate: lib/recaptcha.ts loads it when the enquiry form is used. */

export type Consent = { analytics: boolean }
const KEY = 'wl-consent'
const VERSION = 1
/** Ask again after six months. */
const LIFETIME_MS = 182 * 24 * 60 * 60 * 1000

export const OPEN_EVENT = 'wl:cookie-preferences'
export const CHANGE_EVENT = 'wl:consent-changed'

export function readConsent(): Consent | null {
  if (typeof window === 'undefined') return null
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) ?? 'null')
    if (!saved || saved.v !== VERSION || Date.now() - saved.at > LIFETIME_MS) return null
    return { analytics: saved.analytics === true }
  } catch {
    return null
  }
}

// Kept in memory too, so a choice still applies if storage is unavailable.
let current: Consent | null | undefined

export function currentConsent(): Consent | null {
  if (current === undefined) current = readConsent()
  return current
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? ''

function queue() {
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments)
    }
  }
}

// No advertising tools are used, so every advertising permission stays denied.
const modes = ({ analytics }: Consent) => ({
  analytics_storage: analytics ? 'granted' : 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
})

let loaded = false

/** Loads and configures Google Analytics if allowed. Safe to call repeatedly. */
export function applyConsent(consent: Consent) {
  if (!consent.analytics || !GA_ID) return
  queue()
  if (!loaded) {
    loaded = true
    window.gtag('consent', 'default', modes({ analytics: false }))
    window.gtag('js', new Date())
    window.gtag('set', 'allow_ad_personalization_signals', false)
    window.gtag('set', 'allow_google_signals', false)
    window.gtag('consent', 'update', modes(consent))
    // Page views are sent by GaPageTracker.
    window.gtag('config', GA_ID, { send_page_view: false })
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    document.head.appendChild(script)
  }
}

/** Removes Google's first party cookies on this domain and its parents. */
function clearCookies(pattern: RegExp) {
  const parts = window.location.hostname.split('.')
  const domains = ['', ...parts.map((_, i) => `.${parts.slice(i).join('.')}`)]
  for (const entry of document.cookie.split(';')) {
    const name = entry.split('=')[0].trim()
    if (!pattern.test(name)) continue
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`
    }
  }
}

/** Removes anything left by the Google Ads tag, which this site used to load. */
export function clearAdLeftovers() {
  clearCookies(/^(_gcl|_gac)/)
  try {
    for (const key of Object.keys(window.localStorage)) {
      if (/^_gcl/.test(key)) window.localStorage.removeItem(key)
    }
  } catch {
    // Storage is unavailable, so there is nothing to remove.
  }
}

export function saveConsent(consent: Consent) {
  const before = currentConsent()
  current = consent
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ v: VERSION, at: Date.now(), ...consent }))
  } catch {
    // The choice then lasts for this visit only.
  }
  const withdrew = before?.analytics && !consent.analytics
  if (!consent.analytics) clearCookies(/^(_ga($|_)|_gid$|_gat)/)
  if (withdrew) {
    // A loaded script cannot be unloaded, so reload without it.
    if (GA_ID) (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true
    if (loaded) window.gtag('consent', 'update', modes(consent))
    window.location.reload()
    return
  }
  applyConsent(consent)
  window.dispatchEvent(new Event(CHANGE_EVENT))
}
