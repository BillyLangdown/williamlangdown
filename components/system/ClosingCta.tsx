import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { cardButtonClass, cardButtonFilledClass, heroGutterClass, textLinkClass } from '@/components/system/styles'
import BookingCta from '@/components/booking/BookingCta'
import type { BookingLocation } from '@/lib/booking'

/* The closing call to action for inner pages: a solid navy surface framed like
   the hero. The button is the one on the navy service card. */
export default function ClosingCta({
  heading,
  children,
  cta,
  href,
  bookingLocation,
  topic,
  callOption,
  links,
}: {
  heading: string
  children: React.ReactNode
  /** The page's own action. Leave out when bookingLocation is given. */
  cta?: string
  href?: string
  /** Makes the free call the button, in place of cta and href. */
  bookingLocation?: BookingLocation
  topic?: string
  /** Offers the free call as a quieter second route beside a paid action. */
  callOption?: { note: string; location: BookingLocation }
  /** Up to two quieter routes beside the button. */
  links?: { label: string; href: string }[]
}) {
  const buttonClass = `group ${cardButtonClass} ${cardButtonFilledClass} shrink-0 sm:w-auto sm:min-w-56`
  const arrow = <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />

  return (
    <section data-nav-theme="light" aria-labelledby="closing-cta-heading" className={`bg-bone pb-section-compact pt-[38px] md:pt-[52px] ${heroGutterClass}`}>
      <div data-nav-theme="dark" className="bg-navy px-6 py-12 md:px-8 md:py-16 lg:px-0">
        <div className={`${homeSectionWidthClass} flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between`}>
          <div>
            <h2 id="closing-cta-heading" className="text-balance font-display text-section text-bone">
              {heading}
            </h2>
            <p className="mt-3 max-w-2xl text-lead text-bone/85">{children}</p>
            {links && (
              <p className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
                {links.map((link) => (
                  <Link key={link.href} href={link.href} className={`inline-flex min-h-11 items-center text-support text-bone ${textLinkClass}`}>
                    {link.label}
                  </Link>
                ))}
              </p>
            )}
            {callOption && (
              <div className="mt-4 max-w-2xl">
                <p className="text-support text-bone/75">{callOption.note}</p>
                <BookingCta
                  location={callOption.location}
                  className={`mt-1 inline-flex min-h-11 items-center text-support text-bone ${textLinkClass}`}
                />
              </div>
            )}
          </div>
          {bookingLocation ? (
            <BookingCta location={bookingLocation} topic={topic} className={buttonClass}>
              {arrow}
            </BookingCta>
          ) : (
            href && (
              <Link href={href} className={buttonClass}>
                {cta}
                {arrow}
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  )
}
