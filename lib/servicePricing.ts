// The one pricing model, across every service. Change figures here only.
//
// MINIMUM_FEE is the smallest initial engagement and covers up to
// INCLUDED_HOURS. Further time is HOURLY_RATE. DAY_RATE is an agreed
// DAY_HOURS engagement, not an automatic cap on hourly work. Larger projects are
// quoted individually. Work is invoiced afterwards. Not VAT registered.

export const MINIMUM_FEE = 130
export const INCLUDED_HOURS = 2
export const HOURLY_RATE = 65
export const DAY_RATE = 425
export const DAY_HOURS = 8

/** A clearly scoped review. Set on its own, so it does not follow DAY_RATE. */
export const REVIEW_FROM = 425

/** The UX & Conversion Audit. Set on its own, so it does not follow MINIMUM_FEE. */
export const UX_AUDIT_PRICE = 150

export const formatPrice = (pounds: number) => `£${pounds.toLocaleString('en-GB')}`

export interface PriceDisplay {
  label?: string
  price: string
  details: string[]
  /** Secondary rates, shown side by side under the price. */
  rates?: { price: string; unit: string; label: string }[]
  /** The price is words rather than a figure, so it is set smaller. */
  words?: boolean
}

/** Consultancy and support, on its card and its page. */
export const SUPPORT_PRICING: PriceDisplay = {
  price: `From ${formatPrice(MINIMUM_FEE)}`,
  details: ['Minimum engagement of two hours'],
  rates: [
    { price: formatPrice(HOURLY_RATE), unit: '/hour', label: 'Additional hours' },
    { price: formatPrice(DAY_RATE), unit: '/day', label: 'Agreed eight-hour day' },
  ],
}
