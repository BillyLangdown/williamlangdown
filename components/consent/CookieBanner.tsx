'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { OPEN_EVENT, currentConsent, saveConsent, type Consent } from '@/lib/consent'
import { primaryButtonClass, textLinkClass } from '@/components/system/styles'

/* A compact strip along the foot of the window. Not a modal: the page stays
   usable, and accepting and rejecting are the same size and style. */
export default function CookieBanner() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const focusNext = useRef(false)

  useEffect(() => {
    if (!currentConsent()) setOpen(true)
    const reopen = () => {
      setOpen(true)
      focusNext.current = true
    }
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  // Room at the foot of the page, so the strip never covers the last content.
  useEffect(() => {
    if (!open || !ref.current) return
    const el = ref.current
    const pad = () => (document.body.style.paddingBottom = `${el.offsetHeight}px`)
    pad()
    const observer = new ResizeObserver(pad)
    observer.observe(el)
    if (focusNext.current) {
      el.focus()
      focusNext.current = false
    }
    return () => {
      observer.disconnect()
      document.body.style.paddingBottom = ''
    }
  }, [open])

  if (!open) return null

  const decide = (consent: Consent) => {
    setOpen(false)
    saveConsent(consent)
  }

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Cookie preferences"
      tabIndex={-1}
      data-lenis-prevent
      className="fixed inset-x-0 bottom-0 z-40 max-h-[70svh] overflow-y-auto border-t border-navy/15 bg-bone focus:outline-none"
    >
      <div className="mx-auto flex max-w-[1254px] flex-col gap-4 px-4 py-4 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <p className="max-w-2xl text-support text-ink">
          I use optional analytics cookies only if you allow them. The{' '}
          <Link href="/privacy-policy#cookies" className={textLinkClass}>
            privacy policy
          </Link>{' '}
          explains what they do.
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:items-center">
          <button type="button" onClick={() => decide({ analytics: true })} className={`!px-3 sm:min-w-44 sm:!px-6 ${primaryButtonClass}`}>
            Accept analytics
          </button>
          <button type="button" onClick={() => decide({ analytics: false })} className={`!px-3 sm:min-w-44 sm:!px-6 ${primaryButtonClass}`}>
            Reject
          </button>
        </div>
      </div>
    </div>
  )
}
