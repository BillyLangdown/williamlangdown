export const SITE_URL = 'https://williamlangdown.com'
export const SITE_NAME = 'William Langdown'

// Date the commercial pages were last substantively revised. Used for
// sitemap lastModified so it reflects real edits rather than "now".
export const SITE_UPDATED = '2026-12-03'

export const PERSON_ID = `${SITE_URL}/#person`
export const BUSINESS_ID = `${SITE_URL}/#service`

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === '/' ? '' : path}`
}

/** The image shown when a page without its own is shared: the brand texture. */
export const OG_IMAGE = {
  url: '/images/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'Navy and terracotta textured paper, the William Langdown brand texture',
}

/** Contact link that pre-selects the enquiry type and records which page it came from. */
/** A link from a specialist page or guide. It records the topic and leaves the
    choice of service to the visitor (see lib/enquiry.ts). */
export function contactHref(topic?: string) {
  return topic ? `/contact?${new URLSearchParams({ topic })}` : '/contact'
}
