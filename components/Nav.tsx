'use client'

import Image from 'next/image'
import BookingCta from '@/components/booking/BookingCta'
import Arrow from '@/components/system/Arrow'
import { accentButtonClass, textLinkClass } from '@/components/system/styles'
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

/* framedHero: the page opens on a full-height photograph on phones, like the
   homepage, so the menu button sits on it and the bone strip is left out. */
export default function Nav({ isHome: isHomeProp, framedHero = false }: { isHome?: boolean; framedHero?: boolean } = {}) {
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
  const [overDark, setOverDark] = useState(isHome || framedHero)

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

  // The button is bone over dark surfaces and navy over light ones. It reads
  // what is directly behind it (the nearest data-nav-theme), so a navy card
  // beside the button does not turn it white. Unmarked stretches are light.
  useEffect(() => {
    let frame = 0
    const sample = () => {
      frame = 0
      const button = toggleRef.current
      if (!button) return
      const box = button.getBoundingClientRect()
      if (box.width === 0) return // hidden from md
      const behind = document
        .elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2)
        .find((el) => !headerRef.current?.contains(el))
      setOverDark(behind?.closest<HTMLElement>('[data-nav-theme]')?.dataset.navTheme === 'dark')
    }
    let late: ReturnType<typeof setTimeout> | undefined
    const queue = () => {
      frame ||= requestAnimationFrame(sample)
      // And once more after things stop, when sliding content has settled.
      clearTimeout(late)
      late = setTimeout(sample, 350)
    }
    queue()
    // Capture, so sideways swipe rows are noticed as well as the page.
    window.addEventListener('scroll', queue, { capture: true, passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(late)
      window.removeEventListener('scroll', queue, { capture: true })
      window.removeEventListener('resize', queue)
    }
  }, [pathname, open])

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
          {!framedHero && <div aria-hidden="true" data-nav-theme="light" className="h-16 bg-bone md:hidden" />}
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
            className={`-mr-1 flex min-h-11 min-w-11 flex-col items-center justify-center gap-[5px] rounded-control focus-visible:outline focus-visible:outline-2 ${!open && overDark ? 'focus-visible:outline-bone' : 'focus-visible:outline-navy'}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span
              className="block w-5 h-px transition-all duration-200 origin-center"
              style={{ background: open ? '#10233F' : fg, transform: open ? 'translateY(6px) rotate(45deg)' : 'none' }}
            />
            <span
              className="block w-5 h-px transition-all duration-200"
              style={{ background: open ? '#10233F' : fg, opacity: open ? 0 : 1 }}
            />
            <span
              className="block w-5 h-px transition-all duration-200 origin-center"
              style={{ background: open ? '#10233F' : fg, transform: open ? 'translateY(-6px) rotate(-45deg)' : 'none' }}
            />
          </button>
        </div>

      {/* Mobile menu: sliding drawer from the right, set like a page of the
          site: bone, serif links between thin rules, and the section divider's
          navy mark on the page you are on. */}
      <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-bone md:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="absolute left-gutter top-0 flex h-16 items-center rounded-control focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <Image src="/images/w-logo-dark.png" alt="William Langdown, home" width={390} height={206} sizes="64px" loading="eager" className="h-7 w-auto" />
            </Link>
            <div data-lenis-prevent className="flex h-full flex-col justify-between gap-10 overflow-y-auto px-gutter pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-24">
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
                        className="relative flex min-h-16 items-center justify-between gap-4 border-t border-ink/15 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy"
                      >
                        {active && <span aria-hidden="true" className="absolute -top-0.5 left-0 h-[3px] w-16 bg-navy" />}
                        <span className="font-display text-[32px] leading-none">{label}</span>
                        <Arrow className={active ? 'text-navy' : 'text-ink/40'} />
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + drawerLinks.length * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-3"
              >
                {/* Closing here covers a tap while already on the contact page. */}
                <div className="flex flex-col" onClick={() => setOpen(false)}>
                  <BookingCta location="mobile_menu" className={`${accentButtonClass} w-full !justify-between !px-5`}>
                    <Arrow />
                  </BookingCta>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4" onClick={() => setOpen(false)}>
                  <Link href={MESSAGE_HREF} className={`inline-flex min-h-11 items-center text-support text-ink ${textLinkClass}`}>
                    Send a message
                  </Link>
                  <a href="tel:+447446856927" className="inline-flex min-h-11 items-center text-support font-semibold tabular-nums text-ink">
                    +44 7446 856927
                  </a>
                </div>
                <p className="text-caption text-secondary">Somerset-based, working UK-wide</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </MotionConfig>
      </header>
    </>
  )
}
