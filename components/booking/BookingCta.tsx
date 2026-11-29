'use client'

import Link from 'next/link'
import { introCallHref, introCallLabel, type BookingLocation } from '@/lib/booking'
import { gtagEvent } from '@/lib/gtag'

/* Every free call button and link. A plain link to the calendar on the contact
   page, so no Cal.com script loads anywhere else. The surrounding page supplies
   the look through className.

   A click is only ever reported as a click. BookingCalendar reports the calendar
   opening and any booking. */
export default function BookingCta({
  location,
  topic,
  className,
  label = introCallLabel,
  children,
}: {
  location: BookingLocation
  topic?: string
  className?: string
  /** A shorter wording, only where the full one cannot fit. */
  label?: string
  /** Decoration after the label, such as an arrow. */
  children?: React.ReactNode
}) {
  return (
    <Link
      href={introCallHref(location, topic)}
      className={className}
      onClick={() => gtagEvent('intro_call_cta_click', { cta_location: location })}
    >
      {label}
      {children}
    </Link>
  )
}
