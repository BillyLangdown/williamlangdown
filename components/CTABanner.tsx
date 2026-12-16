'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import BackgroundWord from '@/components/BackgroundWord'
import Container from '@/components/system/Container'
import Arrow from '@/components/system/Arrow'
import { accentButtonClass, primaryButtonClass } from '@/components/system/styles'

import BookingCta from '@/components/booking/BookingCta'
import type { BookingLocation } from '@/lib/booking'

interface Props {
  heading?: string
  description?: string
  cta?: string
  href?: string
  diagonal?: boolean
  /** Opt in to the design system layout. Only the homepage does so far. */
  system?: boolean
  /** With system: the free call replaces cta and href. */
  bookingLocation?: BookingLocation
}

export default function CTABanner({
  heading = 'Have a project in mind?',
  description = 'Tell me what you\u2019re looking to build or improve, and I\u2019ll let you know whether I can help.',
  cta = 'Discuss a project',
  href = '/contact',
  diagonal = false,
  system = false,
  bookingLocation,
}: Props = {}) {
  if (system) {
    return (
      <section data-nav-theme="light" className="relative z-10 overflow-hidden bg-bone py-section">
        <BackgroundWord word="Contact" color="#10233F" opacity={0.045} parallax className="bottom-4 -left-1 md:bottom-6" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <h2 className="text-balance font-display text-section text-ink">{heading}</h2>
              {description && <p className="mt-3 max-w-md text-lead text-secondary">{description}</p>}
            </div>
            {bookingLocation ? (
              <BookingCta location={bookingLocation} className={`${accentButtonClass} shrink-0`}>
                <Arrow />
              </BookingCta>
            ) : (
              <Link href={href} className={`${primaryButtonClass} shrink-0`}>
                {cta}
                <Arrow />
              </Link>
            )}
          </motion.div>
        </Container>
      </section>
    )
  }

  return (
    <section data-nav-theme="light" className="relative z-10 overflow-hidden py-20 md:py-28 px-6 bg-bone">
      <BackgroundWord word="Contact" color="#10233F" opacity={0.045} parallax className="bottom-4 -left-1 md:bottom-6" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start md:flex-row md:items-end md:justify-between gap-8"
        >
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.12] text-ink mb-3">
              {heading}
            </h2>
            {description ? (
              <p className="max-w-md text-base leading-relaxed text-secondary">{description}</p>
            ) : (
              <p className="text-sm text-secondary">
                Not sure on budget yet?{' '}
                <Link href="/services" className="text-ink underline underline-offset-4 hover:text-terracotta transition-colors">
                  See what each service costs
                </Link>
                .
              </p>
            )}
          </div>
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm px-7 py-3.5 rounded-sm font-medium shrink-0 transition-colors"
            style={{ background: '#10233F', color: '#F6F3EE' }}
          >
            {cta}
            {diagonal ? (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 10 L10 2 M3.5 2 H10 V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
