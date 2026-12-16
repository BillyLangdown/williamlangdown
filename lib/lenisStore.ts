import type Lenis from 'lenis'

/* The one Lenis instance for the page, made by SmoothScroll and shared with
   ScreenSnap, which adds its soft settle on top. Null where smooth scrolling is
   off (touch, small screens, reduced motion, the studio). */
let current: Lenis | null = null
const listeners = new Set<(lenis: Lenis | null) => void>()

export const getLenis = () => current

export function setLenis(lenis: Lenis | null) {
  current = lenis
  listeners.forEach((fn) => fn(lenis))
}

export function onLenis(fn: (lenis: Lenis | null) => void) {
  listeners.add(fn)
  fn(current)
  return () => {
    listeners.delete(fn)
  }
}
