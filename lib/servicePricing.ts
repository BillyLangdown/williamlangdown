// The one pricing model, across every service. Change figures here only.
//
// MINIMUM_FEE covers the first INCLUDED_HOURS. Further time is HOURLY_RATE, and
// work that reaches DAY_HOURS is charged at DAY_RATE. Larger projects are
// quoted individually. Work is invoiced afterwards. Not VAT registered.

export const MINIMUM_FEE = 150
export const INCLUDED_HOURS = 2
export const HOURLY_RATE = 65
export const DAY_RATE = 520
export const DAY_HOURS = 8

/** A review is an agreed scope, starting at one day's rate. */
export const REVIEW_FROM = DAY_RATE

/** The UX & Conversion Audit is charged at the minimum. */
export const UX_AUDIT_PRICE = MINIMUM_FEE

export const formatPrice = (pounds: number) => `£${pounds.toLocaleString('en-GB')}`

export interface PriceDisplay {
  label?: string
  price: string
  details: string[]
  /** The price is words rather than a figure, so it is set smaller. */
  words?: boolean
}
