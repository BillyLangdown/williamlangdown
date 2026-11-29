import Image from 'next/image'
import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import { heroImages } from '@/components/capability/heroImages'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { cardButtonClass, cardButtonFilledClass, heroGutterClass } from '@/components/system/styles'
import type { CapabilityContent } from '@/lib/capability/types'

/* The Services hero's frame and height, with the statement and one action set
   directly on the photograph, aligned to the content grid. No price panel. */
export default function CapabilityHero({ page }: { page: CapabilityContent }) {
  const hero = heroImages[page.key]
  return (
    <section data-nav-theme="light" aria-labelledby="capability-heading" className={`bg-bone ${heroGutterClass}`}>
      <div data-nav-theme="dark" className="relative flex min-h-[500px] items-end overflow-hidden bg-navy-deep lg:items-center">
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
              <Link href={page.enquiryHref} className={`group mt-6 ${cardButtonClass} ${cardButtonFilledClass} sm:inline-flex sm:w-auto sm:min-w-64`}>
                {page.cta}
                <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
