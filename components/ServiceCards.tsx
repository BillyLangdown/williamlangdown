import Link from 'next/link'
import {
  currentPrice,
  formatPrice,
  implementationDisplay,
  introOffers,
  offerDisplay,
  type PriceDisplay,
} from '@/lib/servicePricing'
import { COMMERCIAL_SERVICES } from '@/lib/navigation'
import BookingCta from '@/components/booking/BookingCta'
import PriceBlock from '@/components/system/PriceBlock'
import CheckList from '@/components/system/CheckList'
import {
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
    name: 'Technology consultation',
    situation: 'Need a second opinion or help making a technology decision?',
    pricing: offerDisplay(introOffers.consultation),
    deliverables: ['One-hour consultation meeting', 'One hour to research and write your plan', 'Clear next steps you can act on'],
    cta: 'Explore consultation',
    href: COMMERCIAL_SERVICES.consultation.href,
  },
  {
    name: 'Business systems review',
    situation: 'Something isn’t working, but you’re not sure what needs to change?',
    pricing: offerDisplay(introOffers.systemsReview),
    deliverables: ['Review of one system or workflow', 'Detailed investigation', 'Prioritised improvement plan'],
    cta: 'Explore systems review',
    href: COMMERCIAL_SERVICES.systemsReview.href,
    featured: true,
  },
  {
    name: 'Technology implementation',
    situation: 'Ready to put a better solution in place?',
    pricing: implementationDisplay,
    deliverables: ['Workflow automation and integrations', 'Practical AI and custom software', 'Testing and handover'],
    cta: 'Explore implementation',
    href: COMMERCIAL_SERVICES.implementation.href,
  },
]

/* Three equal cards. From lg they share five grid rows (title, description,
   price, inclusions, button) so each lines up, and the cards match in height.
   Below lg they stack at their natural heights. */
export default function ServiceCards({ topic }: { topic?: string } = {}) {
  return (
    <>
      <ul className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-y-0">
        {services.map((s) => (
          <li
            key={s.href}
            // Turns the mobile header light while it is over the navy card.
            data-nav-theme={s.featured ? 'dark' : undefined}
            // The featured card is set apart by colour alone: same size,
            // position and spacing as the other two.
            className={`group relative grid grid-cols-1 content-start rounded-surface border p-6 lg:row-span-5 lg:grid-rows-subgrid lg:p-8 ${
              s.featured ? 'border-navy bg-navy' : 'border-navy/[0.09] bg-paper'
            }`}
          >
            <h3 className={`font-sans text-[22px] font-semibold leading-[1.3] ${s.featured ? 'text-bone' : 'text-ink'}`}>{s.name}</h3>

            <p className={`mt-2 text-list ${s.featured ? 'text-bone/80' : 'text-secondary'}`}>{s.situation}</p>

            <div className="mt-6">
              <PriceBlock pricing={s.pricing} onNavy={s.featured} />
            </div>

            <div className={`mt-4 border-t pt-4 ${s.featured ? 'border-bone/15' : 'border-ink/10'}`}>
              <CheckList items={s.deliverables} onNavy={s.featured} />
            </div>

            <div className="mt-6 self-end">
              {/* The only link in the card; its overlay makes the whole card clickable. */}
              <Link
                href={s.href}
                className={`${cardButtonClass} after:absolute after:inset-0 ${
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

      <div className="mt-6 text-sm leading-normal text-secondary md:text-right">
        <p>
          Proceed with implementation following a systems review and I&rsquo;ll credit the{' '}
          {formatPrice(currentPrice(introOffers.systemsReview))} towards your project.
        </p>
        <p className="mt-2">
          Not sure which is right for you?{' '}
          <BookingCta
            location="service_cards"
            topic={topic}
            className="inline-block py-2 font-semibold text-ink underline decoration-terracotta decoration-2 underline-offset-4 transition-colors hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          />
          .
        </p>
      </div>
    </>
  )
}
