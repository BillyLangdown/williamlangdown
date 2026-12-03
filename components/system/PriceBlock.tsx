import type { PriceDisplay } from '@/lib/servicePricing'

/** The commercial card's price: label, figure and supporting lines. onNavy is
    for the navy surface. */
export default function PriceBlock({ pricing, onNavy = false }: { pricing: PriceDisplay; onNavy?: boolean }) {
  const strong = onNavy ? 'text-bone' : 'text-ink'
  const soft = onNavy ? 'text-bone/80' : 'text-secondary'
  return (
    <>
      {pricing.label && <p className={`text-meta ${soft}`}>{pricing.label}</p>}
      {/* Words keep the figure's line height, so neighbouring cards align. */}
      <p className={`mt-1 font-semibold leading-[43px] tracking-[-0.02em] tabular-nums ${pricing.words ? 'text-[26px]' : 'text-[37px]'} ${strong}`}>
        {pricing.price}
      </p>
      {pricing.details.map((line, i) => (
        <p key={line} className={`mt-1 text-meta ${i === 0 ? `font-medium ${strong}` : soft}`}>
          {line}
        </p>
      ))}
    </>
  )
}
