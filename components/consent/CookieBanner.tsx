'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { OPEN_EVENT, currentConsent, saveConsent, type Consent } from '@/lib/consent'
import { primaryButtonClass, textLinkClass } from '@/components/system/styles'

const CATEGORIES: { key: keyof Consent; name: string; body: string }[] = [
  { key: 'analytics', name: 'Analytics', body: 'Google Analytics, to see which pages are used and whether enquiry forms work.' },
  { key: 'advertising', name: 'Advertising measurement', body: 'Google Ads, to see whether an enquiry followed one of my adverts.' },
]

/* A compact strip along the foot of the window. Not a modal: the page stays
   usable, and accepting and rejecting are the same size and style. */
export default function CookieBanner() {
  const [open, setOpen] = useState(false)
  const [managing, setManaging] = useState(false)
  const [choice, setChoice] = useState<Consent>({ analytics: false, advertising: false })
  const ref = useRef<HTMLDivElement>(null)
  const focusNext = useRef(false)

  useEffect(() => {
    if (!currentConsent()) setOpen(true)
    const reopen = () => {
      setChoice(currentConsent() ?? { analytics: false, advertising: false })
      setManaging(true)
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
  }, [open, managing])

  if (!open) return null

  const decide = (consent: Consent) => {
    setOpen(false)
    setManaging(false)
    saveConsent(consent)
  }

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Cookie preferences"
      tabIndex={-1}
      className="fixed inset-x-0 bottom-0 z-40 max-h-[70svh] overflow-y-auto border-t border-navy/15 bg-bone focus:outline-none"
    >
      <div className="mx-auto flex max-w-[1254px] flex-col gap-4 px-4 py-4 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <p className="text-support text-ink">
            I use optional cookies for analytics and advertising measurement only if you allow them. The{' '}
            <Link href="/privacy-policy#cookies" className={textLinkClass}>
              privacy policy
            </Link>{' '}
            explains what each does.
          </p>
          {managing && (
            <fieldset className="mt-4 space-y-3">
              <legend className="sr-only">Optional cookie categories</legend>
              <p className="text-support text-secondary">
                <span className="font-semibold text-ink">Strictly necessary</span> (always on): remembering this choice.
              </p>
              {CATEGORIES.map((c) => (
                <label key={c.key} className="flex min-h-11 cursor-pointer items-start gap-3 text-support text-secondary">
                  <input
                    type="checkbox"
                    checked={choice[c.key]}
                    onChange={(e) => setChoice((v) => ({ ...v, [c.key]: e.target.checked }))}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#10233F]"
                  />
                  <span>
                    <span className="font-semibold text-ink">{c.name}</span>. {c.body}
                  </span>
                </label>
              ))}
            </fieldset>
          )}
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <button type="button" onClick={() => decide({ analytics: true, advertising: true })} className={`!px-3 sm:!px-6 ${primaryButtonClass}`}>
            Accept all
          </button>
          <button type="button" onClick={() => decide({ analytics: false, advertising: false })} className={`!px-3 sm:!px-6 ${primaryButtonClass}`}>
            Reject non-essential
          </button>
          {managing ? (
            <button type="button" onClick={() => decide(choice)} className="col-span-2 min-h-12 rounded-control border border-navy/35 px-6 text-support font-semibold text-ink hover:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
              Save preferences
            </button>
          ) : (
            <button type="button" onClick={() => setManaging(true)} className={`col-span-2 min-h-11 px-2 text-support text-ink ${textLinkClass}`}>
              Manage preferences
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
