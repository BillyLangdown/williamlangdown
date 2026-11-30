'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { GA_ID } from '@/lib/gtag'
import { CHANGE_EVENT, applyConsent, clearAdLeftovers, currentConsent } from '@/lib/consent'

/** The page address with only campaign parameters kept: anything else typed
    into a link stays out of analytics. */
function reportedLocation() {
  const url = new URL(window.location.href)
  const kept = new URLSearchParams()
  url.searchParams.forEach((value, key) => {
    if (/^(utm_[a-z]+|gclid|gbraid|wbraid)$/.test(key)) kept.append(key, value)
  })
  const query = kept.toString()
  return `${url.origin}${url.pathname}${query ? `?${query}` : ''}`
}

/** The first page view of a visit, only while analytics is allowed.

    Later pages are recorded by GA4 itself: the property's Enhanced measurement
    option "Page changes based on browser history events" must stay on. Sending
    them here as well counted every navigation twice. The first view has to be
    sent explicitly, because `send_page_view` is off so that nothing is sent
    before consent. */
export default function GaPageTracker() {
  const pathname = usePathname()
  const [allowed, setAllowed] = useState(false)
  const sent = useRef(false)

  useEffect(() => {
    const sync = () => {
      const consent = currentConsent()
      if (consent) applyConsent(consent)
      setAllowed(consent?.analytics === true)
    }
    clearAdLeftovers()
    sync()
    window.addEventListener(CHANGE_EVENT, sync)
    return () => window.removeEventListener(CHANGE_EVENT, sync)
  }, [])

  useEffect(() => {
    if (!allowed || !GA_ID) return
    if (sent.current) return
    sent.current = true
    const page_location = reportedLocation()
    window.gtag('event', 'page_view', { send_to: GA_ID, page_location, page_path: pathname, page_title: document.title })
  }, [pathname, allowed])

  return null
}
