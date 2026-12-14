// What the contact form offers, and how links into /contact are read. Shared by
// the page, the form and the server action so they cannot disagree.

import { isBookingLocation, type BookingLocation } from '@/lib/booking'

export const SERVICE_OPTIONS = [
  { value: 'not-sure', label: "I'm not sure yet" },
  { value: 'technology-support', label: 'Technology Consultancy & Support' },
  { value: 'business-systems-review', label: 'Business Systems Review' },
  { value: 'technology-implementation', label: 'Technology Implementation Projects' },
  { value: 'web-digital', label: 'Website design and development' },
] as const

export type ServiceValue = (typeof SERVICE_OPTIONS)[number]['value']

export const isServiceValue = (v: string): v is ServiceValue => SERVICE_OPTIONS.some((o) => o.value === v)
export const serviceLabel = (v: string) => SERVICE_OPTIONS.find((o) => o.value === v)?.label

/** Specialist pages and guides. These record where someone came from. They
    never choose a service, because reading one is not a decision to buy. */
const TOPICS: Record<string, string> = {
  'workflow-automation': 'Workflow automation page',
  'software-integrations': 'Software integrations page',
  'ai-implementation': 'AI implementation page',
  'custom-software': 'Custom software page',
  'web-digital': 'Website design and development page',
  'cost-guide': 'Guide: cost of workflow automation',
  'spreadsheet-guide': 'Guide: replacing spreadsheets',
  'spreadsheet-cleaning': 'Guide: cleaning staff scheduling spreadsheets',
  'spreadsheet-property': 'Guide: property maintenance spreadsheets',
  'spreadsheet-cost': 'Guide: cost of replacing spreadsheets',
  'spreadsheet-options': 'Guide: automate or replace a spreadsheet',
  'spreadsheet-replacement': 'Spreadsheet replacement page',
  'technology-consultation': 'Technology consultation link',
}

/** Older ?service= values. Those with a clear equivalent preselect it. */
const LEGACY_SERVICES: Record<string, { select?: ServiceValue; label: string }> = {
  'technology-consultation': { select: 'technology-support', label: 'Technology consultation link' },
  other: { select: 'not-sure', label: 'Something else link' },
  'business-automation-review': { select: 'business-systems-review', label: 'Business Automation Review link' },
  technology: { select: 'technology-implementation', label: 'Technology & Automation link' },
  digital: { select: 'web-digital', label: 'Web & Digital link' },
  'website-audit': { select: 'web-digital', label: 'UX & Conversion Audit enquiry' },
  unsure: { select: 'not-sure', label: 'Not sure link' },
  strategy: { label: 'Web & Digital (Branding) link' },
  everything: { label: 'More than one of these (older link)' },
  growth: { label: 'Growth Websites (older link)' },
  starter: { label: 'Starter Websites (older link)' },
  software: { label: 'Custom Software (older link)' },
  automation: { label: 'Booking Systems & Automation (older link)' },
  audit: { label: 'Website Audit (older link)' },
  support: { label: 'Website Support (older link)' },
  'care-plans': { label: 'Care Plans (older link)' },
  orla: { label: 'Orla (older link)' },
  build: { label: 'Design & Build (older link)' },
  development: { label: 'Development Help (older link)' },
  design: { label: 'Design (older link)' },
}

const clean = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 80) : '') || undefined

export interface EnquiryLink {
  /** Preselected option, or '' to show the placeholder. */
  service: ServiceValue | ''
  topic?: string
  /** An older service value, kept as context. */
  source?: string
  /** The call button that led here (lib/booking.ts). */
  from?: BookingLocation
}

export function readEnquiryLink(params: { service?: unknown; topic?: unknown; from?: unknown }): EnquiryLink {
  const from = isBookingLocation(params.from) ? params.from : undefined
  const rawService = clean(params.service)
  const topic = clean(params.topic)
  // Specialist pages used to send service=technology with their topic. That was
  // a default, not a choice of implementation.
  const wasTopicDefault = rawService === 'technology' && !!topic && topic !== 'technology-consultation'

  if (rawService && isServiceValue(rawService)) return { service: rawService, topic, from }

  const legacy = rawService && !wasTopicDefault ? LEGACY_SERVICES[rawService] : undefined
  const fromTopic: ServiceValue | '' = topic === 'technology-consultation' ? 'technology-support' : ''
  return {
    service: fromTopic || legacy?.select || '',
    topic,
    source: wasTopicDefault ? undefined : rawService,
    from,
  }
}

/** Human readable context lines for the enquiry email. Unknown values are kept. */
export function enquiryContext(topic?: string, source?: string) {
  const t = clean(topic)
  const s = clean(source)
  return [s && (LEGACY_SERVICES[s]?.label ?? `Link service value: ${s}`), t && (TOPICS[t] ?? `Topic: ${t}`)].filter(
    Boolean,
  ) as string[]
}

/** Reporting values. Only listed values are ever sent to analytics: query
    strings are typed by anyone and could contain personal information. */
export function enquiryAnalytics(service: ServiceValue, topic?: string, source?: string) {
  const [enquiry_type, event] =
    source === 'website-audit'
      ? ['ux_conversion_audit', 'enquiry_ux_audit']
      : service === 'business-systems-review'
        ? ['business_automation_review', 'enquiry_automation_review']
        : ['project', 'enquiry_project']
  return { enquiry_type, event, topic: topic && Object.hasOwn(TOPICS, topic) ? topic : undefined }
}
