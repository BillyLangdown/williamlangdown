'use client'

import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Heading } from '@/lib/article/text'

function Links({ headings, active, onSelect }: { headings: Heading[]; active?: string; onSelect?: () => void }) {
  return (
    <ul className="space-y-1">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            onClick={onSelect}
            aria-current={active === h.id ? 'location' : undefined}
            className={`block border-l-2 py-1 text-support leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy ${
              h.level === 3 ? 'pl-6' : 'pl-3'
            } ${active === h.id ? 'border-terracotta text-ink' : 'border-ink/10 text-secondary hover:text-ink'}`}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Sticky beside the article from lg: marks the section being read. */
export function ContentsSidebar({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string>()

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      // The last heading to have passed the upper quarter of the window.
      let current: string | undefined
      for (const { id } of headings) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.25) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [headings])

  return (
    <nav aria-label="Contents" data-lenis-prevent className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto">
      <p className="mb-3 text-label font-semibold text-ink">Contents</p>
      <Links headings={headings} active={active} />
    </nav>
  )
}

/** A native disclosure above the article below lg. */
export function ContentsDisclosure({ headings }: { headings: Heading[] }) {
  return (
    <details className="group rounded-surface border border-navy/[0.09] bg-paper">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 text-label font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
        Contents
        <ChevronDown aria-hidden="true" size={16} className="shrink-0 group-open:rotate-180" />
      </summary>
      <nav aria-label="Contents" className="px-4 pb-4">
        <Links headings={headings} onSelect={() => document.querySelector('details[open]')?.removeAttribute('open')} />
      </nav>
    </details>
  )
}
