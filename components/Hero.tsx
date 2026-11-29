'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import HeroMedia from '@/components/HeroMedia'
import { heroScrim as SCRIM } from '@/components/system/styles'
import GrowthIntro from '@/components/home/GrowthIntro'
import ScrollReveal from '@/components/ScrollReveal'
import PrimaryNavBar from '@/components/PrimaryNavBar'
import BookingCta from '@/components/booking/BookingCta'
import Arrow from '@/components/system/Arrow'

const IMAGE_SRC =
  '/images/hero-brand-texture-navy-terracotta.jpg'

export default function Hero() {
  return (
    <>
      {/* The one H1. The statement is drawn twice below (mobile and desktop
          layouts), so those copies are hidden from assistive technology. */}
      <h1 className="sr-only">Helping businesses make better use of technology.</h1>

      {/* MOBILE */}
      <div className="bg-bone px-4 pt-4 md:hidden">
        <MobileHero />
      </div>

      {/* DESKTOP */}
      <div className="hidden [scroll-snap-align:start] bg-bone px-6 pb-6 md:block lg:px-8 lg:pb-8 2xl:px-12 2xl:pb-12 [--hero-inset:24px] lg:[--hero-inset:32px] 2xl:[--hero-inset:48px] [--hero-header:80px] lg:[--hero-header:88px]">
        <div data-nav-theme="light">
          <PrimaryNavBar />

        </div>
        <DesktopHero />
      </div>
    </>
  )
}

/* Oversized name, running vertically on both layouts. On desktop it is kept
   very large and sits one gutter in from the top and left, the same margin the
   statement has on the right. The small em offsets cancel the space the font leaves around its
   capitals. On desktop it lifts away as the page scrolls; on mobile it drifts. */
function HeroName({ mobile = false }: { mobile?: boolean }) {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  // Where the browser supports scroll-driven animations (iOS 26+, modern
  // Chrome) the mobile drift runs on the compositor via CSS, which stays
  // smooth on iPhone; elsewhere it falls back to the JS motion value.
  const [native, setNative] = useState(false)
  useEffect(() => {
    setNative(typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()'))
  }, [])
  const vh = () => (typeof window === 'undefined' ? 800 : window.innerHeight)
  // Mobile drifts down slowly. Desktop lifts away
  // faster than the page and fades out, so it's gone before the snap to
  // the next section.
  const y = useTransform(scrollY, (v) =>
    reduceMotion ? 0 : mobile ? Math.min(v, 1000) * 0.35 : -v * 0.8,
  )
  const opacity = useTransform(scrollY, (v) =>
    mobile ? 1 : Math.max(0, 1 - v / (vh() * 0.4)),
  )

  return (
    <motion.div
      aria-hidden="true"
      style={{
        ...(mobile ? (native ? {} : { y, willChange: 'transform' }) : { y, opacity, willChange: 'transform' }),
        fontSize: mobile
          ? 'min(calc((100svh - 32px) / 6.4), 40vw)'
          : // The larger of: sized from the width, or filling the image height
            // ("LANGDOWN" is about 6em long). On wide screens it runs on below
            // the first screen, down the continuous image.
            'max(calc((100vw - var(--hero-inset) * 2 - 2rem) / 7.1), calc((100svh - var(--hero-header) - var(--hero-inset) - var(--gutter) * 2) / 6))',
        writingMode: 'vertical-rl' as const,
        textOrientation: 'sideways' as const,
      }}
      className={`
        ${mobile && native && !reduceMotion ? 'hero-name-drift' : ''}
        pointer-events-none
        absolute
        z-0
        select-none
        ${mobile ? 'left-0 top-0 pl-[0.06em]' : 'left-[calc(var(--gutter)_-_0.04em)] top-[calc(var(--gutter)_-_0.02em)]'}
        font-sans
        font-extrabold
        uppercase
        leading-[0.88]
        tracking-tight
        text-bone/[0.06]
      `}
    >
      William
      <br />
      Langdown
    </motion.div>
  )
}

const SUPPORTING = 'Independent advice and practical solutions for the way your business works.'

/* Desktop. The free call as a bone button, with Services as a quiet text link beside it:
   sans label, fine underline that draws in on hover. DOM order puts the call
   first. */
function HeroActions({ className = '' }: { className?: string }) {
  return (
    <div className={`flex ${className}`}>
      <BookingCta
        location="home_hero"
        className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-control bg-bone px-5 py-3 text-center text-[15px] font-semibold text-navy transition-colors hover:bg-bone-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone lg:px-6"
      >
        <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
      </BookingCta>
      <Link
        href="/services"
        className="group relative inline-flex min-h-11 items-center font-sans text-[15px] font-medium tracking-[-0.01em] text-bone outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone/70 lg:text-base"
      >
        <span className="relative py-1">
          Explore my services
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-terracotta/60" />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-terracotta transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
          />
        </span>
      </Link>
    </div>
  )
}

/* Phones: two text links in equal columns at the foot of the image. The booking
   link leads with a solid, thicker terracotta rule and an arrow. The labels are
   shortened so each stays on one line down to 320px. */
function MobileHeroActions() {
  const link =
    'flex min-h-12 items-end whitespace-nowrap border-b pb-3 text-[13px] text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone min-[375px]:text-[15px]'
  return (
    <div className="mt-5 grid grid-cols-2 gap-4 min-[375px]:gap-5">
      <BookingCta location="home_hero" label="Book a free call" className={`${link} justify-between border-b-2 !border-terracotta font-semibold`}>
        <Arrow className="mb-1 hidden text-terracotta-light min-[360px]:block" />
      </BookingCta>
      <Link href="/services" className={`${link} border-terracotta/50 font-medium`}>
        Explore services
      </Link>
    </div>
  )
}

/* Desktop: bottom right, on two lines of similar length. Lifts
   away and fades with the scroll, like the name, so both are gone before
   the snap to the next section. */
function ValueStatement() {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const lag = () => (typeof window === 'undefined' ? 800 : window.innerHeight) * 0.15
  const y = useTransform(scrollY, (v) => (reduceMotion ? 0 : -Math.max(0, v - lag()) * 0.5))
  const opacity = useTransform(scrollY, (v) =>
    Math.max(0, 1 - Math.max(0, v - lag()) / ((typeof window === 'undefined' ? 800 : window.innerHeight) * 0.45)),
  )

  return (
    <motion.div style={{ y, opacity, willChange: 'transform' }} className="ml-auto flex flex-col items-end">
      <p
        aria-hidden="true"
        className="
          text-right
          font-display
          text-home-hero
          text-white
        "
      >
        <span className="block whitespace-nowrap">Helping businesses make</span>
        <span className="block whitespace-nowrap">better use of technology.</span>
      </p>
      <p className="mt-5 whitespace-nowrap text-right text-body text-bone/90 lg:text-lead">{SUPPORTING}</p>
      <HeroActions className="mt-6 items-center justify-end gap-8 lg:mt-8" />
    </motion.div>
  )
}

function MobileValueStatement() {
  return (
    <p
      aria-hidden="true"
      className="
        mt-0
        text-right
        font-display
        text-[clamp(1.5rem,calc((100vw-3rem)/10.5),2.9rem)]
        leading-[1.1]
        tracking-tight
        text-white
      "
    >
      <span className="block">Helping businesses</span>
      <span className="block">make better use</span>
      <span className="block">of technology.</span>
    </p>
  )
}

/* ================================================================
   MOBILE
   ================================================================ */

function MobileHero() {
  return (
    <>
      <section
        data-nav-theme="dark"
        className="
          relative
          h-[calc(115svh_-_32px)]
          w-full
        "
      >
        {/* Locked visual */}
        <div
          className="
            sticky
            top-0
            h-[calc(100svh_-_32px)]
            w-full
            overflow-hidden
            bg-bone
          "
        >
          <div className="absolute inset-0">
            <HeroMedia
              imageSrc={IMAGE_SRC}
              imageAlt="Navy and terracotta brand texture, William Langdown"
            />
          </div>

          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: SCRIM }}
          />

        </div>

        {/* Copy over locked image */}
        <div
          className="
            relative
            z-10
            overflow-hidden
            -mt-[calc(100svh_-_32px)]
            h-[calc(100svh_-_32px)]
            w-full
          "
        >
          <HeroName mobile />
          <div
            className="
              flex
              h-full
              flex-col
              justify-end
              px-gutter
              pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))]
            "
          >
            <MobileValueStatement />
            <MobileHeroActions />
          </div>
        </div>
      </section>

      <section
        data-nav-theme="light"
        className="relative w-full bg-bone py-section"
        style={{ scrollSnapAlign: 'start' }}
      >
        <ScrollReveal>
          <GrowthIntro />
        </ScrollReveal>
      </section>
    </>
  )
}

/* ================================================================
   DESKTOP
   ================================================================ */

function DesktopHero() {
  return (
    <section
      data-nav-theme="dark"
      className="
        relative
        bg-bone
      "
    >
      {/* Shared sticky image */}
      <div
        className="
          sticky
          top-0
          h-[100svh]
          w-full
          overflow-hidden
        "
      >
        <div className="absolute inset-0">
          <HeroMedia
            imageSrc={IMAGE_SRC}
            imageAlt="Navy and terracotta brand texture, William Langdown"
          />
        </div>

        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: SCRIM }}
        />
      </div>

      {/* Content over shared image */}
      <div className="relative z-10 -mt-[100svh]">
        {/* FRAME 1 */}
        <div
          className="
            relative
            h-[calc(100svh_-_var(--hero-header)_-_var(--hero-inset))]
            w-full
          "
        >
          {/* Proposition */}
          <div
            className="
              absolute
              bottom-[calc(clamp(2rem,6svh,4rem)_+_3rem)]
              right-gutter
              z-20
            "
          >
            <ValueStatement />
          </div>

          <HeroName />
        </div>

        {/* FRAME 2 */}
        <div className="relative flex min-h-[100svh] w-full items-center py-section [scroll-snap-align:start]">
          {/* Extra shade so small text stays readable over the image. It fades
              in, so there is no edge where this screen begins. */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(10,24,48,0) 0, rgba(10,24,48,0.62) 9rem)' }}
          />
          <ScrollReveal className="relative w-full">
            <GrowthIntro />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}