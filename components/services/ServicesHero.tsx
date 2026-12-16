import Image from 'next/image'
import Link from 'next/link'
import { cardButtonClass, cardButtonFilledClass, heroGutterClass, heroScrim, textLinkClass } from '@/components/system/styles'
import HeroLinks from '@/components/system/HeroLinks'
import BookingCta from '@/components/booking/BookingCta'
import Arrow from '@/components/system/Arrow'
import { MESSAGE_HREF } from '@/lib/booking'

/* A compact, static version of the homepage hero: the same inset frame and
   gutters, square corners, and a right aligned statement one gutter in from the
   corner of the image. No pinned scrolling. */
export default function ServicesHero() {
  return (
    <section data-nav-theme="light" aria-labelledby="services-page-title" className={`bg-bone ${heroGutterClass}`}>
      <div data-nav-theme="dark" className="relative flex h-[440px] max-md:h-[calc(100svh-32px)] items-end justify-end overflow-hidden bg-navy lg:h-[max(500px,calc(100svh-var(--hero-header,88px)-4.5rem))]">
        <Image
          src="/images/hero-services.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1536px) calc(100vw - 96px), (min-width: 1024px) calc(100vw - 64px), (min-width: 768px) calc(100vw - 48px), calc(100vw - 32px)"
          // Holds the stepped base of the stonework, the subject of the photograph.
          className="object-cover object-[40%_58%]"
        />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: heroScrim }} />
        {/* Phones only: the crop puts pale stone behind the heading, so the lower
            part is darkened enough for it to stay readable. */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/70 via-55% to-transparent to-80% md:hidden" />
        <div className="relative px-gutter pb-gutter text-right">
          <h1 id="services-page-title" className="ml-auto max-w-[17ch] text-balance font-display text-hero text-bone">
            Technology consultancy for your business.
          </h1>
          <p className="ml-auto mt-4 max-w-md text-balance text-lead text-bone">
            Help with software, business processes and new systems.
          </p>
          <HeroLinks location="services_hero" href={MESSAGE_HREF} label="Send a message" className="mt-6 text-left md:hidden" />
          <div className="mt-6 flex flex-wrap items-center justify-end gap-8 max-md:hidden">
            <BookingCta location="services_hero" className={`group ${cardButtonClass} ${cardButtonFilledClass} sm:w-auto sm:min-w-64`}>
              <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
            </BookingCta>
            <Link href={MESSAGE_HREF} className={`inline-flex min-h-11 items-center text-support text-bone ${textLinkClass}`}>
              Send a message
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
