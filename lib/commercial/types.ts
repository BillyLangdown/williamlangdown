import type { LucideIcon } from 'lucide-react'
import type { BookingLocation } from '@/lib/booking'
import type { PriceDisplay } from '@/lib/servicePricing'

export type ServiceKey = 'consultation' | 'systemsReview' | 'implementation'

/** Pages on this template. The audit is a secondary website service, not a fourth offer. */
export type ServicePageKey = ServiceKey | 'websiteAudit'

type Feature = { Icon: LucideIcon; name: string; body?: string }

/** The only section compositions a commercial service page may use. Each has its
    own layout and surface (DESIGN_PATTERNS.md). */
export type Section = { id: string; heading: string; intro?: string } & (
  /** Centred heading over a two by two grid of cards. */
  | { type: 'cards'; items: Feature[] }
  /** Centred heading and short text. */
  | { type: 'statement'; paragraphs: string[] }
  /** Tinted band: explanation beside separated deliverables. */
  | { type: 'deliverables'; items: Feature[]; note?: string; aside?: { heading: string; body: string } }
  /** Centred heading over equal, unboxed columns. */
  | { type: 'stages'; items: Feature[] }
  /** Explanation beside a divided list. */
  | { type: 'scope'; lead: string; items: string[]; note?: string }
  /** Linked capability rows. */
  | { type: 'capabilities'; items: (Feature & { href: string; body: string })[] }
  /** One contained surface: the situation beside possible recommendations. */
  | { type: 'example'; situationHeading: string; paragraphs: string[]; recommendationsHeading: string; recommendations: string[] }
  /** Restrained terracotta tinted panel. */
  | { type: 'credit'; paragraphs: string[]; link: { href: string; label: string } }
  /** Explanation beside a panel of considerations. */
  | { type: 'pricing'; paragraphs: string[]; lead: string; items: string[]; link?: { href: string; label: string } }
)

export interface CommercialService {
  key: ServicePageKey
  path: string
  /** Replaces the links to the other two main offers. */
  related?: { heading: string; items: { href: string; name: string; body: string; cta: string }[] }
  title: string
  intro: string
  cta: string
  enquiryHref: string
  pricing: PriceDisplay
  deliverables: string[]
  engagement: string[]
  sections: Section[]
  faqs: { q: string; a: string }[]
  closing: { heading: string; body: string }
  /** The optional free call, and how it differs from this paid service. */
  callOption?: { note: string; location: BookingLocation }
  meta: { title: string; description: string; serviceType: string }
}
