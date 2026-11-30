'use client'

import Image from 'next/image'
import BookingCta from '@/components/booking/BookingCta'
import { MESSAGE_HREF } from '@/lib/booking'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import PrimaryNavBar, { primaryNavFrameClass } from '@/components/PrimaryNavBar'
import { PRIMARY_NAV as links } from '@/lib/navigation'

// The drawer also lists Home. The desktop navigation does not (the logo covers it).
const drawerLinks = [{ href: '/', label: 'Home' }, ...links]

const FOCUSABLE = 'a[href], button:not([disabled])'

const HEADER_HEIGHT = 64
// Where the page is sampled for the button's colour. Away from the homepage it
// is the button's centre, so the bone strip above a dark hero reads as light.
const SAMPLE_LINE = { home: HEADER_HEIGHT, other: HEADER_HEIGHT / 2 }

export default function Nav({ isHome: isHomeProp }: { isHome?: boolean } = {}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  // isHome is passed explicitly by the home page rather than derived purely
  // from pathname here: on Vercel, ISR re-rendering this route on the server
  // was intermittently resolving pathname to something other than '/',
  // showing the desktop white nav bar on a hard refresh of home until a
  // client-side navigation re-rendered it correctly. Passing it down removes
  // that dependency for the one case that matters.
  const isHome = isHomeProp ?? pathname === '/'
  // Bar is always transparent; only the text/icon colour adapts to
  // whatever section is currently sitting behind it.
  const [overDark, setOverDark] = useState(isHome)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Full-screen takeover shouldn't let the page scroll behind it.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // While open: focus stays on the menu button and the drawer, Escape closes it
  // and returns focus, and widening to the desktop layout closes it.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (e.key !== 'Tab' || !headerRef.current) return
      const items = Array.from(headerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement as HTMLElement | null
      const outside = !active || !headerRef.current.contains(active)
      if (e.shiftKey && (outside || active === first)) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && (outside || active === last)) {
        e.preventDefault()
        first?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const onWiden = () => desktop.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onWiden)
    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onWiden)
    }
  }, [open])

  // Watches every section tagged data-nav-theme and flips overDark to
  // match whichever one currently sits behind the fixed bar, so nav text
  // stays readable over both dark and light sections without a background.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-theme]'))
    if (sections.length === 0) return

    const active = new Set<HTMLElement>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement
          if (entry.isIntersecting) active.add(el)
          else active.delete(el)
        })
        const current = [...sections].reverse().find((el) => active.has(el))
        // Away from the homepage, unmarked stretches of a page are light.
        if (current) setOverDark(current.dataset.navTheme === 'dark')
        else if (!isHome) setOverDark(false)
      },
      {
        rootMargin: `-${SAMPLE_LINE[isHome ? 'home' : 'other']}px 0px -${Math.max(window.innerHeight - SAMPLE_LINE[isHome ? 'home' : 'other'] - 1, 0)}px 0px`,
        threshold: 0,
      }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [pathname, isHome])

  const fg = overDark ? '#F6F3EE' : '#10233F'

  return (
    <>
      {/* The homepage draws its own desktop header inside the hero, and its hero
          is framed from the top on mobile. Every other page gets the same
          desktop header here, plus a bone strip for the mobile button to sit on. */}
      {!isHome && (
        <>
          <div className={`relative z-20 hidden md:block ${primaryNavFrameClass}`}>
            <PrimaryNavBar />
          </div>
          <div aria-hidden="true" data-nav-theme="light" className="h-16 bg-bone md:hidden" />
        </>
      )}

      {/* Mobile header: a transparent bar holding the menu button */}
      <header
        ref={headerRef}
        className="fixed left-0 right-0 top-0 z-50 md:hidden"
        {...(open && { role: 'dialog', 'aria-modal': true, 'aria-label': 'Menu' })}
      >
        <div className="relative z-[70] mx-auto flex h-16 max-w-6xl items-center justify-end px-gutter">
          {/* Mobile burger / close */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(!open)}
            className={`-mr-3 flex min-h-11 min-w-11 flex-col items-center justify-center gap-[5px] rounded-control focus-visible:outline focus-visible:outline-2 ${open || overDark ? 'focus-visible:outline-bone' : 'focus-visible:outline-navy'}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span
              className="block w-5 h-px transition-all duration-200 origin-center"
              style={{ background: open ? '#F6F3EE' : fg, transform: open ? 'translateY(6px) rotate(45deg)' : 'none' }}
            />
            <span
              className="block w-5 h-px transition-all duration-200"
              style={{ background: open ? '#F6F3EE' : fg, opacity: open ? 0 : 1 }}
            />
            <span
              className="block w-5 h-px transition-all duration-200 origin-center"
              style={{ background: open ? '#F6F3EE' : fg, transform: open ? 'translateY(-6px) rotate(-45deg)' : 'none' }}
            />
          </button>
        </div>

      {/* Mobile menu: sliding drawer from the right */}
      <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="md:hidden fixed inset-0 z-[55]"
              style={{ background: 'rgba(10,24,48,0.5)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="md:hidden fixed inset-y-0 right-0 z-[60] w-[85%] max-w-sm"
              style={{ background: '#10233F' }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* The white version of the header's mark, at its own proportions. */}
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="absolute left-6 top-0 flex h-16 items-center rounded-control focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bone"
              >
                <Image src="/images/w-logo-white.png" alt="William Langdown, home" width={1322} height={706} sizes="64px" loading="eager" className="h-8 w-auto" />
              </Link>
              <div className="h-full flex flex-col justify-between px-6 pt-28 pb-10 overflow-y-auto">
                <nav aria-label="Main" className="flex flex-col">
                  {drawerLinks.map(({ href, label }, i) => {
                    const active = pathname === href || (href !== '/' && pathname.startsWith(href))
                    return (
                      <motion.div
                        key={href}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          href={href}
                          onClick={() => setOpen(false)}
                          aria-current={pathname === href ? 'page' : undefined}
                          className="block border-b border-bone/10 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-bone"
                        >
                          <span
                            className="font-sans font-extrabold uppercase tracking-tight leading-none transition-colors"
                            style={{ fontSize: 'clamp(1.75rem, 7vw, 2.25rem)', color: active ? '#C1613D' : '#F6F3EE' }}
                          >
                            {label}
                          </span>
                        </Link>
                      </motion.div>
                    )
                  })}
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + drawerLinks.length * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col gap-5"
                >
                  <div className="flex flex-col gap-1">
                    <a href="tel:+447446856927" className="text-sm font-semibold text-bone">
                      +44 7446 856927
                    </a>
                    <p className="text-xs text-bone/50">Somerset-based, working UK-wide</p>
                  </div>
                  {/* Closing here covers a tap while already on the contact page. */}
                  <div className="flex flex-col items-center gap-1" onClick={() => setOpen(false)}>
                    <BookingCta
                      location="mobile_menu"
                      className="inline-flex w-full justify-center items-center gap-2 text-sm px-6 py-3.5 rounded-sm font-medium bg-bone text-navy"
                    />
                    <Link href={MESSAGE_HREF} className="inline-flex min-h-11 items-center text-sm text-bone underline decoration-terracotta underline-offset-4">
                      Send a message
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </MotionConfig>
      </header>
    </>
  )
}
