import Link from 'next/link'
import { REVIEW_FROM, SUPPORT_PRICING, formatPrice, type PriceDisplay } from '@/lib/servicePricing'
import { COMMERCIAL_SERVICES } from '@/lib/navigation'
import BookingCta from '@/components/booking/BookingCta'
import TextLink from '@/components/system/TextLink'
import Arrow from '@/components/system/Arrow'
import { REVIEWS } from '@/lib/reviews'
import { PRICING_HREF } from '@/components/system/PricingSummary'
import PriceBlock from '@/components/system/PriceBlock'
import CheckList from '@/components/system/CheckList'
import {
  accentButtonClass,
  cardButtonClass,
  cardButtonFilledClass,
  cardButtonOutlineClass,
} from '@/components/system/styles'

interface Service {
  name: string
  situation: string
  pricing: PriceDisplay
  deliverables: string[]
  cta: string
  href: string
  featured?: boolean
}

const services: Service[] = [
  {
    name: 'Technology Consultancy & Support',
    situation: 'Something slow, broken or confusing, and you want it sorted?',
    pricing: SUPPORT_PRICING,
    deliverables: ['Software chosen on independent advice', 'Tools that work the way your team does', 'Problems fixed, not just reported'],
    cta: 'Explore consultancy & support',
    href: COMMERCIAL_SERVICES.support.href,
    featured: true,
  },
  {
    name: 'Business Systems Review',
    situation: 'Something could work better, and you want to know exactly what to change?',
    pricing: { price: `From ${formatPrice(REVIEW_FROM)}`, details: ['For a clearly scoped review'] },
    deliverables: ['See where time is being lost, and why', 'A clear list of what to change first', 'Recommendations in writing to act on', 'A follow-up conversation to go through them', 'If nothing needs to change, I’ll say so'],
    cta: 'Explore systems review',
    href: COMMERCIAL_SERVICES.systemsReview.href,
  },
  {
    name: 'Technology Implementation Projects',
    situation: 'Want new technology in place, or your systems working together?',
    pricing: { price: 'Individually quoted', details: ['Based on what the work involves'], words: true },
    deliverables: ['Software set up and working, not left in a drawer', 'Systems connected so data is entered once', 'Internal tools, custom software and practical AI', 'Scope and price agreed before work begins', 'Tested and handed over so you can use it'],
    cta: 'Explore implementation',
    href: COMMERCIAL_SERVICES.implementation.href,
  },
]

/* Three equal cards. From lg they share five grid rows (title, description,
   inclusions, price, button) so each lines up, and the cards match in height.
   Below lg they stack at their natural heights. */
export default function ServiceCards({ topic }: { topic?: string } = {}) {
  return (
    <>
      {/* Below lg the cards sit in one row that swipes sideways, the next card showing at the edge. */}
      <ul className="-mx-4 mt-8 lg:mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:-mx-6 md:scroll-px-6 md:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-6 lg:gap-y-0 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">

        {services.map((s) => (
          <li
            key={s.href}
            // Turns the mobile header light while it is over the navy card.
            data-nav-theme={s.featured ? 'dark' : undefined}
            // The featured card is set apart by colour alone: same size,
            // position and spacing as the other two.
            className={`group relative grid w-[86%] shrink-0 snap-start grid-cols-1 content-start rounded-surface sm:w-[60%] md:w-[46%] lg:w-auto border p-5 transition-transform md:p-6 duration-200 ease-out lg:motion-safe:hover:scale-[1.02] lg:row-span-5 lg:grid-rows-subgrid ${
              s.featured ? 'border-navy bg-navy' : 'border-navy/[0.09] bg-paper'
            }`}
          >
            <h3 className={`font-sans text-[22px] font-semibold leading-[1.3] ${s.featured ? 'text-bone' : 'text-ink'}`}>{s.name}</h3>

            <p className={`mt-2 text-list ${s.featured ? 'text-bone/80' : 'text-secondary'}`}>{s.situation}</p>

            {/* What you get comes before what it costs. */}
            <div className={`mt-4 border-t pt-4 ${s.featured ? 'border-bone/15' : 'border-ink/10'}`}>
              <CheckList items={s.deliverables} onNavy={s.featured} />
            </div>

            <div className={`mt-4 border-t pt-3 ${s.featured ? 'border-bone/15' : 'border-ink/10'}`}>
              <PriceBlock pricing={s.pricing} onNavy={s.featured} />
            </div>

            <div className="mt-4 self-end">
              {/* The only link in the card; its overlay makes the whole card clickable. */}
              <Link
                href={s.href}
                className={`${cardButtonClass} after:absolute after:inset-0 after:rounded-surface [-webkit-tap-highlight-color:transparent] ${
                  s.featured ? cardButtonFilledClass : cardButtonOutlineClass
                }`}
              >
                {s.cta}
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-1">
                  <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </li>
        ))}
      </ul>

      {/* Set on the cards' own three columns: the client's words across the first
          two, the call to action under the third, its button as wide as the
          card buttons above. */}
      <div className="mt-8 grid grid-cols-1 gap-8 border-t border-ink/10 pt-8 lg:mt-6 lg:pt-5 lg:grid-cols-3 lg:items-center lg:gap-6">
        <figure className="lg:col-span-2 lg:pr-16">
          <blockquote className="text-balance font-display text-quote text-ink">“{REVIEWS[0].short}”</blockquote>
          <figcaption className="mt-3 text-support font-medium text-ink">{REVIEWS[0].company}</figcaption>
        </figure>

        <div className="flex flex-col gap-3">
          <p className="text-support text-secondary">
            Not sure which fits? The first call is free and lasts 20 minutes, and I’ll say if I can’t help.
          </p>
          <BookingCta location="service_cards" topic={topic} className={`${accentButtonClass} w-full !justify-between !px-5`}>
            <Arrow />
          </BookingCta>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="text-caption text-secondary">Cost agreed first, invoiced afterwards.</p>
            <TextLink href={PRICING_HREF} className="text-ink">
              How pricing works
            </TextLink>
          </div>
        </div>
      </div>
    </>
  )
}
