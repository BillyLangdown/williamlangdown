// Short descriptions used when one service page links to the others. Kept apart
// from the page content so pages do not import each other.
import { COMMERCIAL_SERVICES } from '@/lib/navigation'
import type { ServiceKey } from './types'

export const SERVICE_SUMMARIES: Record<ServiceKey, { name: string; href: string; body: string; cta: string }> = {
  consultation: {
    name: 'Technology consultation',
    href: COMMERCIAL_SERVICES.consultation.href,
    body: 'Independent advice on a technology question or decision, with follow-up research and a written action plan.',
    cta: 'Explore consultation',
  },
  systemsReview: {
    name: 'Business systems review',
    href: COMMERCIAL_SERVICES.systemsReview.href,
    body: 'A structured investigation into one agreed business system or workflow, with a prioritised plan for improving it.',
    cta: 'Explore systems review',
  },
  implementation: {
    name: 'Technology implementation',
    href: COMMERCIAL_SERVICES.implementation.href,
    body: 'Putting an agreed improvement into place, from automation and integrations to custom software.',
    cta: 'Explore implementation',
  },
}
