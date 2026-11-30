'use client'

import { useEffect, useRef, useState } from 'react'
import Cal, { getCalApi } from '@calcom/embed-react'
import { CAL_LINK, CAL_URL, type BookingLocation } from '@/lib/booking'
import { gtagEvent } from '@/lib/gtag'
import { textLinkClass } from '@/components/system/styles'

const NAMESPACE = 'intro-call'
/** After this long without an answer, say so. The calendar can still arrive. */
const SLOW_MS = 15000

/* Cal.com's calendar. Importing this file is what brings in Cal.com's code, so
   only BookingCalendar loads it, and only once the calendar is wanted.

   Analytics receives where the visitor came from and nothing else: Cal.com's
   booking details include names, so they are never passed on. */
export default function CalEmbed({ from }: { from?: BookingLocation }) {
  const [state, setState] = useState<'loading' | 'ready' | 'slow' | 'failed'>('loading')
  const opened = useRef(false)
  const booked = useRef(new Set<string>())
  const location = useRef(from ?? 'contact_page')

  useEffect(() => {
    let active = true
    let detach = () => {}
    const slow = window.setTimeout(() => setState((s) => (s === 'loading' ? 'slow' : s)), SLOW_MS)
    const params = () => ({ cta_location: location.current })

    const onReady = () => {
      setState('ready')
      if (opened.current) return
      opened.current = true
      gtagEvent('intro_call_booking_opened', params())
    }
    const onFailed = () => setState('failed')
    // Cal.com says a successful booking might not be confirmed yet, so only an
    // accepted one counts as booked.
    const onBooked = (e: CustomEvent<{ data: { uid?: string; status?: string } }>) => {
      const { uid = '', status = '' } = e.detail.data
      if (booked.current.has(uid)) return
      booked.current.add(uid)
      gtagEvent(status.toUpperCase() === 'ACCEPTED' ? 'intro_call_booked' : 'intro_call_booking_pending', params())
    }

    getCalApi({ namespace: NAMESPACE }).then((cal) => {
      if (!active) return
      cal('ui', {
        theme: 'light',
        cssVarsPerTheme: { light: { 'cal-brand': '#10233F' }, dark: { 'cal-brand': '#10233F' } },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
      cal('on', { action: 'linkReady', callback: onReady })
      cal('on', { action: 'linkFailed', callback: onFailed })
      cal('on', { action: 'bookingSuccessfulV2', callback: onBooked })
      detach = () => {
        cal('off', { action: 'linkReady', callback: onReady })
        cal('off', { action: 'linkFailed', callback: onFailed })
        cal('off', { action: 'bookingSuccessfulV2', callback: onBooked })
      }
    }, onFailed)

    return () => {
      active = false
      window.clearTimeout(slow)
      detach()
    }
  }, [])

  return (
    <>
      <p role="status" className="text-support text-secondary">
        {state === 'loading' && 'Loading available times…'}
        {state === 'slow' && 'The calendar is taking a while to load.'}
        {state === 'failed' && 'The calendar could not load here.'}
      </p>
      <Cal
        namespace={NAMESPACE}
        calLink={CAL_LINK}
        config={{ layout: 'month_view', theme: 'light' }}
        className="min-h-[560px] w-full"
        style={{ width: '100%', overflow: 'auto' }}
      />
      <p className="mt-3 text-center text-support text-secondary">
        Having trouble?{' '}
        <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className={`inline-block py-2 text-ink ${textLinkClass}`}>
          Open the calendar on Cal.com
        </a>{' '}
        or choose &ldquo;Send a message&rdquo; above.
      </p>
    </>
  )
}
