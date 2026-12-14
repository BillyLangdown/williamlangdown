import SectionHeading from '@/components/system/SectionHeading'
import TextLink from '@/components/system/TextLink'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { innerSectionClass, readableBodyClass } from '@/components/system/styles'
import { DAY_HOURS, DAY_RATE, HOURLY_RATE, INCLUDED_HOURS, MINIMUM_FEE, formatPrice } from '@/lib/servicePricing'

export const PRICING_HREF = '/services#pricing'

const rates = [
  { price: formatPrice(MINIMUM_FEE), body: `Minimum initial engagement, covering up to ${INCLUDED_HOURS === 2 ? 'two' : INCLUDED_HOURS} hours` },
  { price: formatPrice(HOURLY_RATE), body: 'Each additional hour' },
  { price: formatPrice(DAY_RATE), body: `An agreed ${DAY_HOURS === 8 ? 'eight' : DAY_HOURS}-hour day` },
  { price: 'Quoted', body: 'Longer-term engagements and implementation projects' },
]

/** The short explanation, for pages without the service cards. */
export function PricingNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-support text-secondary ${className}`}>
      We start with a free 20-minute conversation. Paid work is {formatPrice(MINIMUM_FEE)} for up to two hours, then{' '}
      {formatPrice(HOURLY_RATE)} an hour, or {formatPrice(DAY_RATE)} for an agreed eight-hour day.{' '}
      <TextLink href={PRICING_HREF} className="text-ink">
        How pricing works
      </TextLink>
    </p>
  )
}

/** The one full explanation of pricing, on /services. */
export default function PricingSummary() {
  return (
    <section id="pricing" data-nav-theme="light" aria-labelledby="pricing-heading" className={`scroll-mt-16 ${innerSectionClass}`}>
      <div className={`${homeSectionWidthClass} grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-16`}>
        <SectionHeading
          id="pricing-heading"
          title="What it costs"
          intro="We start with a free 20-minute conversation to understand what you want to achieve, see whether I can help and discuss sensible next steps. Consultancy after that is paid."
        />
        <div className="rounded-surface border border-navy/[0.09] bg-paper p-6 lg:p-8">
          <dl>
            {rates.map(({ price, body }) => (
              <div key={price} className="flex items-baseline gap-6 border-t border-ink/10 py-4 first:border-t-0 first:pt-0">
                <dt className="w-24 shrink-0 text-panel-title font-semibold tabular-nums text-ink">{price}</dt>
                <dd className={readableBodyClass}>{body}</dd>
              </div>
            ))}
          </dl>
          <div className={`space-y-3 border-t border-ink/10 pt-4 ${readableBodyClass}`}>
            <p>
              A shorter piece of work can become a full day if we both agree and I have the time, and what you’ve already
              agreed counts towards it. If hourly work looks likely to pass six hours, I’ll offer the day rate first.
            </p>
            <p>
              We agree the work and any extra cost before I do it, and I invoice afterwards. Larger projects have payment
              arrangements agreed individually. Travel and third-party costs are agreed separately. I’m not VAT
              registered, so no VAT is added.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
