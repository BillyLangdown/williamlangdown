import type { LucideIcon } from 'lucide-react'
import type { Section } from '@/lib/commercial/types'

export type CapabilityKey =
  | 'workflowAutomation'
  | 'softwareIntegrations'
  | 'aiImplementation'
  | 'customSoftware'
  | 'webDigital'
  | 'spreadsheetReplacement'

type Link = { href: string; label: string }

type Base = { id: string; heading: string; intro?: string }

/** Compositions shared with the commercial pages, plus the capability ones. */
export type CapabilitySection =
  | Extract<Section, { type: 'cards' | 'stages' | 'pricing' }>
  | (Base &
      (
        /** The existing situation on a light surface beside the improved one on navy. */
        | {
            type: 'comparison'
            before: { heading: string; items: string[] }
            after: { heading: string; items: string[] }
            note: string
          }
        /** Explanation beside unboxed capability rows. */
        | { type: 'list'; items: { Icon: LucideIcon; name: string; body: string }[]; note?: string }
        /** Navy band: how the work can be built. */
        | { type: 'technology'; groups: { name: string; body: string; items?: string[] }[]; note: string }
        /** Explanation beside ruled, unboxed points. */
        | { type: 'principles'; items: { name: string; body: string; link?: Link }[] }
        /** A panel of from and to pairs. */
        | { type: 'pairs'; pairs: [string, string][] }
        /** Real background, with a screenshot of delivered work where relevant. */
        | {
            type: 'experience'
            paragraphs: string[]
            stats?: { value: string; label: string }[]
            image?: { src: string; alt: string; width: number; height: number }
            link: Link
          }
        /** The homepage's grid of published projects. */
        | { type: 'work'; link: Link; also: { before: string; link: Link } }
      ))

export interface CapabilityContent {
  key: CapabilityKey
  path: string
  title: string
  intro: string
  cta: string
  enquiryHref: string
  /** Recorded with a "Not sure" enquiry from the commercial cards. */
  topic: string
  sections: CapabilitySection[]
  faqs: { q: string; a: string; link?: Link }[]
  /** Slugs in preferred order. Unpublished ones are left out. */
  articles: string[]
  related: { href: string; name: string; body: string; cta: string }[]
  closing: { heading: string; body: string }
  meta: {
    title: string
    description: string
    schemaName: string
    serviceType?: string
    priceFrom?: number
    /** Sharing image, where the page has its own. */
    image?: { url: string; width: number; height: number; alt: string }
  }
}
