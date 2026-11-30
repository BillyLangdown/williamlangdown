'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import type { BookingLocation } from '@/lib/booking'
import { primaryButtonClass } from '@/components/system/styles'
import { toolkitSurfaceClass } from '@/components/home/toolkitSurface'

const CalEmbed = dynamic(() => import('@/components/booking/CalEmbed'), {
  ssr: false,
  loading: () => <p className="min-h-[560px] text-support text-secondary">Loading available times…</p>,
})

/* Nothing from Cal.com is requested until the visitor asks for the calendar:
   either by arriving through a call button (`from`) or by pressing the button
   here. People who only write an enquiry never load it. */
export default function BookingCalendar({ from }: { from?: BookingLocation }) {
  const [pressed, setPressed] = useState(false)

  return (
    <div className={`${toolkitSurfaceClass} p-3 md:p-6`}>
      {pressed || from ? (
        <CalEmbed from={from} />
      ) : (
        <div className="flex flex-col items-center px-3 py-8 text-center">
          <p className="mb-6 max-w-md text-body text-secondary">
            A chance to tell me what&rsquo;s going on, get to know each other and see whether I&rsquo;m the right person to
            help. There&rsquo;s no expectation that you go on to pay for anything.
          </p>
          <button type="button" onClick={() => setPressed(true)} className={primaryButtonClass}>
            Show available times
          </button>
          <p className="mt-3 max-w-md text-support text-secondary">
            The calendar is provided by Cal.com and loads when you open it.
          </p>
        </div>
      )}
    </div>
  )
}
