'use client'

import { useEffect } from 'react'

/* Homepage, desktop only: turns on strict section snapping once the first
   `.screen` is half way up the window, and off again on the way back up. The
   hero above it keeps scrolling freely. The CSS is in app/globals.css. */
export default function ScreenSnap() {
  useEffect(() => {
    const root = document.documentElement
    const desktop = window.matchMedia('(min-width: 1024px)')
    const update = () => {
      const first = document.querySelector('.screen')
      const past = !!first && first.getBoundingClientRect().top <= window.innerHeight * 0.5
      root.classList.toggle('snap-screens', desktop.matches && past)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      root.classList.remove('snap-screens')
    }
  }, [])

  return null
}
