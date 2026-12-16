'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { getLenis, setLenis } from '@/lib/lenisStore'

/* Smooth, eased wheel and trackpad scrolling on every page. Mouse and trackpad
   screens from tablet width up only: touch keeps its own native momentum, and
   anyone who prefers reduced motion keeps ordinary scrolling. The Sanity studio
   is left alone. ScreenSnap adds the soft settle on the pages built in screens. */
export default function SmoothScroll() {
  const pathname = usePathname()
  const enabled = !pathname.startsWith('/studio')

  useEffect(() => {
    if (!enabled) return
    const fine = window.matchMedia('(min-width: 768px) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null
    let frame = 0

    const start = () => {
      if (lenis) return
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true })
      setLenis(lenis)
      const loop = (time: number) => {
        lenis?.raf(time)
        frame = requestAnimationFrame(loop)
      }
      frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      lenis?.destroy()
      lenis = null
      setLenis(null)
    }
    const update = () => (fine.matches && !reduced.matches ? start() : stop())

    update()
    fine.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => {
      fine.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
      stop()
    }
  }, [enabled])

  // A new page opens at the top, unless the link points at a place on it.
  useEffect(() => {
    const lenis = getLenis()
    if (!lenis) return
    lenis.resize()
    if (!window.location.hash) lenis.scrollTo(0, { immediate: true, force: true })
  }, [pathname])

  return null
}
