'use client'

import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

/* Below lg the calculator sits behind its heading, closed, so it takes one row
   of the page instead of a full band. From lg it is always shown, as before. */
export default function CalculatorDisclosure({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  return (
    <>
      <h3 className="mb-4 hidden text-balance font-display text-title text-ink lg:block">{title}</h3>
      <h3 className="lg:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-11 w-full items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
        >
          <span>
            <span className="block font-display text-title text-ink">{title}</span>
            <span className="mt-1 block font-sans text-support font-normal text-secondary">{hint}</span>
          </span>
          <ChevronDown aria-hidden="true" size={24} strokeWidth={1.75} className={`shrink-0 text-ink transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      <div id={panelId} className={`${open ? 'mt-4 block' : 'hidden'} lg:mt-0 lg:block`}>
        {children}
      </div>
    </>
  )
}
