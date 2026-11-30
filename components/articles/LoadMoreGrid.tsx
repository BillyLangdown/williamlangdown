'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { primaryButtonClass } from '@/components/system/styles'

/** The first few items, with a button that shows the rest. Every item stays in
    the page's HTML, so search engines can follow the older links. */
export default function LoadMoreGrid({ items, initial = 6 }: { items: { key: string; node: ReactNode }[]; initial?: number }) {
  const [showAll, setShowAll] = useState(false)
  const list = useRef<HTMLUListElement>(null)

  // The button disappears, so move keyboard focus to the first article it revealed.
  useEffect(() => {
    if (showAll) list.current?.children[initial]?.querySelector('a')?.focus({ preventScroll: true })
  }, [showAll, initial])

  return (
    <>
      <ul ref={list} className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {items.map(({ key, node }, i) => (
          <li key={key} hidden={!showAll && i >= initial}>
            {node}
          </li>
        ))}
      </ul>
      {!showAll && items.length > initial && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setShowAll(true)} className={primaryButtonClass}>
            Load more
          </button>
        </div>
      )}
    </>
  )
}
