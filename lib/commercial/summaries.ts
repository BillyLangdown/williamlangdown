// Short descriptions used when one service page links to the others. Kept apart
// from the page content so pages do not import each other.
import { COMMERCIAL_SERVICES } from '@/lib/navigation'
import type { ServiceKey } from './types'

export const SERVICE_SUMMARIES: Record<ServiceKey, { name: string; href: string; body: string; cta: string }> = {
  support: {
    name: 'Technology Consultancy & Support',
    href: COMMERCIAL_SERVICES.support.href,
    body: 'Advice and hands-on help with software, from choosing and setting it up to dealing with problems.',
    cta: 'Explore consultancy & support',
  },
  systemsReview: {
    name: 'Business Systems Review',
    href: COMMERCIAL_SERVICES.systemsReview.href,
    body: 'A look at an agreed process or system, with practical recommendations in writing.',
    cta: 'Explore systems review',
  },
  implementation: {
    name: 'Technology Implementation Projects',
    href: COMMERCIAL_SERVICES.implementation.href,
    body: 'Choosing, connecting and putting technology in place, from a small change to custom software.',
    cta: 'Explore implementation',
  },
}
