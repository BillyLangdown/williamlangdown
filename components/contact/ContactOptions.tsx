'use client'

import { useEffect, useRef, useState } from 'react'
import { CalendarDays, PenLine } from 'lucide-react'
import BookingCalendar from '@/components/booking/BookingCalendar'
import ContactForm from '@/components/ContactForm'
import type { EnquiryLink } from '@/lib/enquiry'

type Choice = 'book' | 'enquiry'

const options = [
  { id: 'book', Icon: CalendarDays, title: 'Book a call', detail: 'Free, 20 minutes' },
  { id: 'enquiry', Icon: PenLine, title: 'Send a message', detail: 'Reply within one business day' },
] as const

/* The two ways to get in touch, as tabs. Both panels stay mounted, so anything
   typed into the form survives a switch. Call links arrive with `from`; service
   and topic links without it open the form. #book and #enquiry also work. */
export default function ContactOptions({ link }: { link: EnquiryLink }) {
  const initial: Choice = !link.from && (link.service || link.topic || link.source) ? 'enquiry' : 'book'
  const [choice, setChoice] = useState<Choice>(initial)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  // A new link into this page resets the choice. An #enquiry address wins.
  useEffect(() => setChoice(window.location.hash === '#enquiry' ? 'enquiry' : initial), [initial, link.from])

  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.slice(1)
      if (hash === 'book' || hash === 'enquiry') setChoice(hash)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    // A link used while already on this page, such as the one in the phone menu,
    // changes the address without a hashchange event.
    const fromClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.('a')?.getAttribute('href')
      if (href?.startsWith('/contact') && href.endsWith('#enquiry')) setChoice('enquiry')
    }
    document.addEventListener('click', fromClick, true)
    return () => {
      window.removeEventListener('hashchange', fromHash)
      document.removeEventListener('click', fromClick, true)
    }
  }, [])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const next = choice === 'book' ? 1 : 0
    setChoice(options[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <div id="book" className="scroll-mt-20 md:scroll-mt-4">
      <span id="enquiry" className="block scroll-mt-20" />
      <div role="tablist" aria-label="Ways to get in touch" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-3 md:gap-6">
        {options.map(({ id, Icon, title, detail }, i) => {
          const selected = choice === id
          return (
            <button
              key={id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={selected}
              aria-controls={`panel-${id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setChoice(id)}
              className={`flex flex-col items-start gap-2 rounded-surface border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy md:flex-row md:items-center md:gap-4 md:p-6 ${
                selected ? 'border-navy bg-navy text-bone' : 'border-navy/35 bg-paper text-ink hover:border-navy hover:bg-navy/[0.07]'
              }`}
            >
              <Icon size={20} strokeWidth={1.75} aria-hidden="true" className={`shrink-0 ${selected ? 'text-terracotta-light' : 'text-terracotta'}`} />
              <span className="block">
                <span className="block text-label font-semibold">{title}</span>
                <span className={`mt-1 block text-meta ${selected ? 'text-bone/75' : 'text-secondary'}`}>{detail}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div role="tabpanel" id="panel-book" aria-labelledby="tab-book" hidden={choice !== 'book'} className="mt-4 md:mt-6">
        <BookingCalendar from={link.from} />
      </div>
      <div role="tabpanel" id="panel-enquiry" aria-labelledby="tab-enquiry" hidden={choice !== 'enquiry'} className="mt-4 md:mt-6">
        <ContactForm link={link} />
      </div>
    </div>
  )
}
