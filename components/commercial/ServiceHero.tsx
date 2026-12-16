import Image from 'next/image'
import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import CheckList from '@/components/system/CheckList'
import { PRICING_HREF } from '@/components/system/PricingSummary'
import PriceBlock from '@/components/system/PriceBlock'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass, primaryButtonClass, textLinkClass } from '@/components/system/styles'
import HeroLinks from '@/components/system/HeroLinks'
import BookingCta from '@/components/booking/BookingCta'
import type { BookingLocation } from '@/lib/booking'
import { heroImages } from '@/components/commercial/heroImages'
import type { CommercialService } from '@/lib/commercial/types'

/* The photograph framed like the homepage hero, carrying the statement and a
   warm off-white price panel. 60/40 from lg. */
export default function ServiceHero({ service }: { service: CommercialService }) {
  const hero = heroImages[service.key]
  // Services that offer the call at the foot offer it here too.
  const callLocation = service.callOption?.location.replace('_closing', '_hero') as BookingLocation | undefined
  return (
    <section data-nav-theme="light" aria-labelledby="service-heading" className={`bg-bone ${heroGutterClass}`}>
      <div className="relative flex flex-col justify-center md:overflow-hidden md:bg-navy-deep lg:min-h-[max(500px,calc(100svh-var(--hero-header,88px)-4.5rem))]">
        {/* A band above the text when stacked; the whole background from lg. */}
        <div data-nav-theme="dark" className="relative h-52 bg-navy-deep sm:h-64 max-md:absolute max-md:inset-x-0 max-md:top-0 max-md:h-[calc(100svh-32px)] lg:absolute lg:inset-0 lg:h-auto">
          <Image
            src={hero.src}
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="(min-width: 1536px) calc(100vw - 96px), (min-width: 1024px) calc(100vw - 64px), (min-width: 768px) calc(100vw - 48px), calc(100vw - 32px)"
            className={`object-cover ${hero.position}`}
          />
          {/* Eases the band into the navy below it. */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-deep to-transparent lg:hidden" />
          <div aria-hidden="true" className="absolute inset-0 hidden lg:block" style={{ background: hero.shade }} />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 via-40% to-transparent to-75% md:hidden" />
        </div>
        <div className="relative w-full px-4 pb-4 pt-2 max-md:px-0 max-md:pb-0 max-md:pt-0 md:px-8 md:pb-8 lg:px-0 lg:py-12">
          <div className={`${homeSectionWidthClass} grid grid-cols-1 gap-8 max-md:gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-6`}>
            {/* On phones the name and introduction stand at the foot of a
                full-height photograph; the price follows below. */}
            <div data-nav-theme="dark" className="px-2 max-md:px-6 max-md:flex max-md:min-h-[calc(100svh-32px)] max-md:flex-col max-md:justify-end max-md:pb-4 md:px-0 lg:pr-12">
              <h1 id="service-heading" className="text-balance font-display text-page text-bone">
                {service.title}
              </h1>
              <p className="mt-4 max-w-xl text-lead text-bone">{service.intro}</p>
              {/* Phones: the price card is below the photograph, so the actions are offered on it too. */}
              <HeroLinks location={callLocation} href={service.enquiryHref} label={callLocation ? 'Send a message' : service.cta} className="mt-6 md:hidden" />
            </div>

            <div role="group" aria-labelledby="summary-heading" data-nav-theme="light" className="rounded-surface border border-navy/[0.09] bg-paper p-6 lg:p-8">
              <h2 id="summary-heading" className="sr-only">
                Price and what is included
              </h2>
              <PriceBlock pricing={service.pricing} />
              <div className="mt-4 border-t border-ink/10 pt-4">
                <CheckList items={service.deliverables} className="space-y-2 [&>li]:!text-list" />
              </div>
              <div className="mt-4 space-y-1 border-t border-ink/10 pt-4 text-support text-secondary">
                {service.engagement.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              {service.key !== 'websiteAudit' && (
                <p className="mt-2">
                  <Link href={PRICING_HREF} className={`inline-flex min-h-11 items-center text-support text-ink ${textLinkClass}`}>
                    How pricing works
                  </Link>
                </p>
              )}
              {service.callFirst && callLocation ? (
                <>
                  <BookingCta location={callLocation} className={`group mt-4 w-full !justify-between !px-4 sm:!px-6 ${primaryButtonClass}`}>
                    <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
                  </BookingCta>
                  <p className="mt-3 text-center">
                    <Link href={service.enquiryHref} className={`inline-flex min-h-11 items-center text-support text-ink ${textLinkClass}`}>
                      {service.cta}
                    </Link>
                  </p>
                </>
              ) : (
                <>
                  <Link href={service.enquiryHref} className={`group mt-4 w-full !justify-between !px-4 sm:!px-6 ${primaryButtonClass}`}>
                    {service.cta}
                    <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
                  </Link>
                  {callLocation && (
                    <p className="mt-3 text-center">
                      <BookingCta location={callLocation} className={`inline-flex min-h-11 items-center text-support text-ink ${textLinkClass}`} />
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
