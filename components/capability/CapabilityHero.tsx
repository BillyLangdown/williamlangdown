import Image from 'next/image'
import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import { heroImages } from '@/components/capability/heroImages'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { cardButtonClass, cardButtonFilledClass, heroGutterClass, textLinkClass } from '@/components/system/styles'
import HeroLinks from '@/components/system/HeroLinks'
import BookingCta from '@/components/booking/BookingCta'
import type { CapabilityContent } from '@/lib/capability/types'

/* The Services hero's frame and height, with the statement and one action set
   directly on the photograph, aligned to the content grid. No price panel. */
export default function CapabilityHero({ page }: { page: CapabilityContent }) {
  const hero = heroImages[page.key]
  return (
    <section data-nav-theme="light" aria-labelledby="capability-heading" className={`bg-bone ${heroGutterClass}`}>
      <div data-nav-theme="dark" className="relative flex min-h-[500px] max-md:min-h-[calc(100svh-32px)] items-end overflow-hidden bg-navy-deep lg:items-center lg:min-h-[max(500px,calc(100svh-var(--hero-header,88px)-4.5rem))]">
        <Image
          src={hero.src}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1536px) calc(100vw - 96px), (min-width: 1024px) calc(100vw - 64px), (min-width: 768px) calc(100vw - 48px), 100vw"
          className={`object-cover ${hero.position}`}
        />
        <div aria-hidden="true" className="absolute inset-0 hidden lg:block" style={{ background: hero.shade }} />
        {/* Below lg the text sits at the foot, so only the lower part is shaded. */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/80 via-55% to-transparent to-85% lg:hidden" />
        <div className="relative w-full px-6 pb-8 pt-32 md:px-8 lg:px-0 lg:py-16">
          <div className={homeSectionWidthClass}>
            <div className="max-w-xl">
              <h1 id="capability-heading" className="text-balance font-display text-page text-bone">
                {page.title}
              </h1>
              <p className="mt-4 text-lead text-bone">{page.intro}</p>
              <HeroLinks location="capability_hero" topic={page.topic} href={page.enquiryHref} label="Send a message" className="mt-6 md:hidden" />
              <div className="mt-6 flex flex-wrap items-center gap-8 max-md:hidden">
                <BookingCta location="capability_hero" topic={page.topic} className={`group w-full ${cardButtonClass} ${cardButtonFilledClass} sm:w-auto sm:min-w-64`}>
                  <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
                </BookingCta>
                <Link href={page.enquiryHref} className={`inline-flex min-h-11 items-center text-support text-bone ${textLinkClass}`}>
                  Send a message
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
