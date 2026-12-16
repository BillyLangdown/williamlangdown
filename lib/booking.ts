// The free 20-minute introductory call: the one place its destination and wording
// are set. Notes are in docs/booking-setup.md.

/** The Cal.com event, as the part of its address after cal.com/. */
export const CAL_LINK = 'william-langdown-ixwk7o/15min'

/** The same event on Cal.com, offered if the calendar cannot load here. */
export const CAL_URL = `https://cal.com/${CAL_LINK}`

export const introCallLabel = 'Book a free 20-minute call'

/** The written route offered beside a call button: the contact page, form open. */
export const MESSAGE_HREF = '/contact#enquiry'

/** Where a call button sits. Reported to analytics, and the only values the
    contact page accepts from a link. */
export const BOOKING_LOCATIONS = [
  'home_hero',
  'home_video',
  'home_closing',
  'home_toolkit',
  'home_insights',
  'service_cards',
  'services_closing',
  'support_closing',
  'systems_review_closing',
  'implementation_closing',
  'capability_closing',
  'about_hero',
  'about_closing',
  'contact_page',
  'services_hero',
  'capability_hero',
  'support_hero',
  'systems_review_hero',
  'implementation_hero',
  'case_study_closing',
  'article_end',
  'mobile_menu',
] as const

export type BookingLocation = (typeof BOOKING_LOCATIONS)[number]

export const isBookingLocation = (v: unknown): v is BookingLocation => (BOOKING_LOCATIONS as readonly unknown[]).includes(v)

/** The calendar on the contact page. `from` also tells that page to open it. */
export function introCallHref(location: BookingLocation, topic?: string) {
  return `/contact?${new URLSearchParams({ from: location, ...(topic && { topic }) })}#book`
}
