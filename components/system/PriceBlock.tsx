import type { PriceDisplay } from '@/lib/servicePricing'

/** The commercial card's price: label, figure and supporting lines. onNavy is
    for the navy surface. */
export default function PriceBlock({ pricing, onNavy = false }: { pricing: PriceDisplay; onNavy?: boolean }) {
  const strong = onNavy ? 'text-bone' : 'text-ink'
  const soft = onNavy ? 'text-bone/80' : 'text-secondary'
  return (
    <>
      {pricing.label && (
        <p
          className={`text-meta ${
            // Terracotta shades chosen for small-text contrast on each surface.
            pricing.introductory ? `font-medium ${onNavy ? 'text-terracotta-light' : 'text-terracotta-deep'}` : soft
          }`}
        >
          {pricing.label}
        </p>
      )}
      <p className={`mt-1 text-[37px] font-semibold leading-[1.15] tracking-[-0.02em] tabular-nums ${strong}`}>{pricing.price}</p>
      {pricing.details.map((line, i) => (
        <p key={line} className={`mt-1 text-meta ${i === 0 ? `font-medium ${strong}` : soft}`}>
          {line}
        </p>
      ))}
    </>
  )
}
