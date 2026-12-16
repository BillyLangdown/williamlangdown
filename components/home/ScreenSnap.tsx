'use client'

import { useEffect } from 'react'
import type Lenis from 'lenis'
import { onLenis } from '@/lib/lenisStore'

/* Pages built one section per screen (desktop). The smooth scrolling itself is
   in SmoothScroll; this adds a soft settle on top of it: once scrolling stops,
   the page eases the rest of the way to the next screen edge in the direction
   of travel. Nothing is forced mid-gesture, and a section taller than the
   window scrolls freely through its middle.

   Where there is no smooth scrolling (touch, reduced motion, small screens),
   the CSS in app/globals.css gives a gentle proximity snap on desktop. */

const SETTLE_DELAY = 140 // ms of stillness before settling
const SETTLE_TIME = 1.05 // seconds
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function ScreenSnap() {
  useEffect(() => {
    const root = document.documentElement
    const desktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)')

    let lenis: Lenis | null = null
    let off: (() => void) | undefined
    let timer: ReturnType<typeof setTimeout> | undefined
    // A settle owns the scroll until this time, so its own movement is not mistaken for a new gesture.
    let settleUntil = 0

    // The rest points either side of the current position, measured fresh each
    // time because images and fonts change heights after load. Null means the
    // visitor is inside a tall section and is free to scroll.
    const around = (y: number) => {
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      const points: number[] = [0]
      for (const el of document.querySelectorAll<HTMLElement>('.screen')) {
        const r = el.getBoundingClientRect()
        const top = Math.round(r.top + window.scrollY)
        const bottomAligned = Math.round(top + r.height - vh)
        if (r.height > vh * 1.05) {
          if (y > top && y < bottomAligned) return null
          points.push(top, bottomAligned)
        } else if (!el.classList.contains('screen-first')) {
          points.push(top)
        }
      }
      const clean = points.map((p) => Math.min(Math.max(p, 0), max)).sort((m, n) => m - n)
      const behind = [...clean].reverse().find((p) => p <= y) ?? 0
      const ahead = clean.find((p) => p >= y) ?? max
      return { behind, ahead }
    }

    const glideTo = (target: number) => {
      settleUntil = performance.now() + SETTLE_TIME * 1000 + 120
      lenis?.scrollTo(target, { duration: SETTLE_TIME, easing: easeInOutCubic, lock: false })
    }

    /* Go the way the visitor was heading. A small nudge returns to where they
       were; a real push of more than a tenth of the gap carries on to the next
       edge. That is what makes it feel like momentum, not a magnet. */
    const settle = () => {
      if (!lenis || performance.now() < settleUntil || !desktop.matches) return
      // Where the glide is heading, so a gesture still carrying momentum counts in full.
      const y = lenis.targetScroll
      const down = lenis.direction >= 0

      // The homepage hero scrolls its own animation above the first screen, so
      // it is left alone until its last half window, when a downward push
      // carries on into the first screen.
      if (!document.querySelector('.screen-first')) {
        const first = document.querySelector<HTMLElement>('.screen')
        if (first) {
          const top = Math.round(first.getBoundingClientRect().top + window.scrollY)
          if (y < top - window.innerHeight * 0.5) return
          if (y < top) {
            if (down) glideTo(top)
            return
          }
        }
      }

      const near = around(y)
      if (!near || near.ahead === near.behind) return
      const gap = near.ahead - near.behind
      const travelled = down ? (y - near.behind) / gap : (near.ahead - y) / gap
      const target = travelled >= 0.1 ? (down ? near.ahead : near.behind) : down ? near.behind : near.ahead
      if (Math.abs(target - y) < 2) return
      glideTo(target)
    }

    const attach = (next: Lenis | null) => {
      off?.()
      clearTimeout(timer)
      lenis = next
      if (next) {
        off = next.on('scroll', () => {
          if (performance.now() < settleUntil) return
          clearTimeout(timer)
          timer = setTimeout(settle, SETTLE_DELAY)
        })
      }
      fallback()
    }

    // The CSS fallback: proximity snapping on desktop once the first screen has
    // reached the middle of the window. Off whenever Lenis is running.
    const fallback = () => {
      const first = document.querySelector('.screen')
      const past = !!first && first.getBoundingClientRect().top <= window.innerHeight * 0.5
      root.classList.toggle('snap-screens', !lenis && desktop.matches && past)
    }

    const unsubscribe = onLenis(attach)
    window.addEventListener('scroll', fallback, { passive: true })
    window.addEventListener('resize', fallback)

    return () => {
      unsubscribe()
      off?.()
      clearTimeout(timer)
      window.removeEventListener('scroll', fallback)
      window.removeEventListener('resize', fallback)
      root.classList.remove('snap-screens')
    }
  }, [])

  return null
}
