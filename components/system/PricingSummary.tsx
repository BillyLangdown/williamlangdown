import SectionHeading from '@/components/system/SectionHeading'
import TextLink from '@/components/system/TextLink'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { innerSectionClass, readableBodyClass } from '@/components/system/styles'
import { DAY_HOURS, DAY_RATE, HOURLY_RATE, INCLUDED_HOURS, MINIMUM_FEE, formatPrice } from '@/lib/servicePricing'

export const PRICING_HREF = '/services#pricing'

const rates = [
  { price: formatPrice(MINIMUM_FEE), body: `Minimum, including ${INCLUDED_HOURS === 2 ? 'two' : INCLUDED_HOURS} hours of work` },
  { price: formatPrice(HOURLY_RATE), body: 'Each additional hour' },
  { price: formatPrice(DAY_RATE), body: `${DAY_HOURS === 8 ? 'Eight' : DAY_HOURS} hours of work` },
]

/** The short explanation shown under the service cards. */
export function PricingNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-support text-secondary ${className}`}>
      The first conversation is free. Work starts at {formatPrice(MINIMUM_FEE)}, including two hours, then{' '}
      {formatPrice(HOURLY_RATE)} an hour or {formatPrice(DAY_RATE)} for eight hours. Anything extra is agreed first.{' '}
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
          intro="The first conversation is free. We talk about what you need, whether I can help and what it’s likely to cost."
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
          <p className={`border-t border-ink/10 pt-4 ${readableBodyClass}`}>
            We agree the work and the cost before I start, and I invoice afterwards. Any extra time is agreed with you
            first. Larger projects are quoted individually, with payment arrangements agreed for each one. Travel and
            third-party costs are agreed separately. I’m not VAT registered, so no VAT is added.
          </p>
        </div>
      </div>
    </section>
  )
}
