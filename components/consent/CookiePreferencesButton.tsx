'use client'

import { OPEN_EVENT } from '@/lib/consent'

/** Reopens the choice, so consent can be changed or withdrawn at any time. */
export default function CookiePreferencesButton({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className} style={style}>
      Cookie preferences
    </button>
  )
}
