// Introductory pricing for the fixed-price services. Each offer is set up on
// its own.
//
//   active             false shows the standard price only, with no offer wording
//   introductoryPrice  shown while the offer is active
//   standardPrice      the normal price
//   bookingAllocation  the number in "Available for the next N bookings".
//                      It is plain text, not a live count: nothing updates it,
//                      so switch `active` off once those bookings are taken.
//                      null hides the line.

export interface IntroOffer {
  active: boolean
  introductoryPrice: number
  standardPrice: number
  bookingAllocation: number | null
}

export const introOffers = {
  consultation: { active: false, introductoryPrice: 99, standardPrice: 150, bookingAllocation: 5 },
  systemsReview: { active: false, introductoryPrice: 395, standardPrice: 559, bookingAllocation: 5 },
} satisfies Record<string, IntroOffer>

export const IMPLEMENTATION_FROM = 1500

/** The UX & Conversion Audit: a secondary, fixed price website service. No introductory offer. */
export const UX_AUDIT_PRICE = 149

export const formatPrice = (pounds: number) => `£${pounds.toLocaleString('en-GB')}`

export const currentPrice = (offer: IntroOffer) => (offer.active ? offer.introductoryPrice : offer.standardPrice)

export interface PriceDisplay {
  label?: string
  price: string
  details: string[]
  introductory: boolean
}

export function offerDisplay(offer: IntroOffer): PriceDisplay {
  const price = formatPrice(currentPrice(offer))
  if (!offer.active) return { price, details: [], introductory: false }
  const { standardPrice, bookingAllocation: n } = offer
  return {
    label: 'Introductory rate',
    price,
    details: [
      `Normally ${formatPrice(standardPrice)}`,
      ...(n ? [n === 1 ? 'Available for the next booking' : `Available for the next ${n} bookings`] : []),
    ],
    introductory: true,
  }
}

export const implementationDisplay: PriceDisplay = {
  label: 'Projects starting from',
  price: formatPrice(IMPLEMENTATION_FROM),
  details: ['Individually scoped and quoted'],
  introductory: false,
}
