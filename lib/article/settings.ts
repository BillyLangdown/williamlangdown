import { UX_AUDIT_PRICE, currentPrice, formatPrice, introOffers } from '@/lib/servicePricing'

/* Per article settings that do not belong in the body: the search metadata
   recommended by the SEO plan of 26 November 2026, topical related reading and
   one service recommendation. The visible H1 and summary stay as published. */

export interface Recommendation {
  heading: string
  body: string
  href: string
  label: string
}

export interface ArticleSettings {
  /** The full <title>. Falls back to "{title} | William Langdown". */
  metaTitle?: string
  metaDescription?: string
  related: string[]
  recommendation?: Recommendation
}

const SPREADSHEETS = 'when-should-a-business-replace-spreadsheets-with-custom-software'
const COST = 'how-much-does-business-workflow-automation-cost-uk'
const AGENTIC = 'agentic-ai-and-the-small-business-admin-problem'
const CONSTRUCTION = 'how-ai-is-changing-the-construction-industry-and-why-small-builders-should-pay-attention'
const MOBILE = 'mobile-first-isn-t-always-right-here-s-how-to-actually-think-about-screen-size'
const FIVE = 'the-first-5-things-i-check-when-looking-at-a-website'
const TRUST = 'the-trust-signals-that-actually-matter-on-a-product-page'

const audit: Recommendation = {
  heading: 'Want a second opinion on your website?',
  body: `The UX & Conversion Audit is a ${formatPrice(UX_AUDIT_PRICE)} review of how clearly your website communicates, builds trust and helps visitors get in touch.`,
  href: '/website-audit',
  label: 'About the UX & Conversion Audit',
}

export const ARTICLE_SETTINGS: Record<string, ArticleSettings> = {
  [SPREADSHEETS]: {
    metaTitle: 'Replace Spreadsheets With Custom Software: When and How',
    metaDescription: 'When to replace spreadsheets with custom software, when to keep them, plus warning signs, costs and migration risks. A practical UK guide.',
    related: [COST, AGENTIC],
    recommendation: {
      heading: 'Not sure which route fits?',
      body: `A business systems review looks at one agreed system or workflow and sets out what to improve first. It is currently ${formatPrice(currentPrice(introOffers.systemsReview))}.`,
      href: '/services/business-systems-review',
      label: 'About the business systems review',
    },
  },
  [COST]: {
    metaTitle: 'Workflow Automation Cost UK: What Affects It',
    metaDescription: 'What drives workflow automation costs: systems, APIs, data quality, testing, subscriptions and maintenance, and what to expect before a quote.',
    related: [SPREADSHEETS, AGENTIC],
    recommendation: {
      heading: 'Costing an automation of your own?',
      body: 'See the kinds of work I automate, how a project is agreed and what affects its price.',
      href: '/services/workflow-automation',
      label: 'Workflow automation for businesses',
    },
  },
  [AGENTIC]: {
    metaTitle: 'Agentic AI and Operational Admin | William Langdown',
    metaDescription: 'How agentic AI differs from the chatbots you have tried, why it matters now, and what it looks like when AI takes actions, not just answers.',
    related: [CONSTRUCTION, COST],
    recommendation: {
      heading: 'Thinking about AI for your own admin?',
      body: 'I look at the task first, including whether conventional automation would be more reliable than AI.',
      href: '/services/ai-implementation',
      label: 'Practical AI implementation',
    },
  },
  [CONSTRUCTION]: {
    metaTitle: 'How AI Is Changing Construction Firms | William Langdown',
    metaDescription: 'How AI is changing UK construction and trades, from instant enquiry replies to automated quotes and follow-ups, and where it really helps.',
    related: [AGENTIC, COST],
    recommendation: {
      heading: 'Is the admin taking up your evenings?',
      body: 'Enquiry handling, follow-ups and reminders are often good places to look at automation.',
      href: '/services/workflow-automation',
      label: 'Workflow automation for businesses',
    },
  },
  [MOBILE]: {
    metaTitle: 'When Mobile-First Design Is Wrong | William Langdown',
    related: [FIVE, TRUST],
    recommendation: {
      heading: 'Planning changes to your website?',
      body: 'See how I approach website design and development, starting with the people who will use it.',
      href: '/services/web-digital',
      label: 'Website design and development',
    },
  },
  [FIVE]: { metaTitle: '5 Things I Check First on a Website | William Langdown', related: [TRUST, MOBILE], recommendation: audit },
  [TRUST]: { metaTitle: 'Product Page Trust Signals That Work | William Langdown', related: [FIVE, MOBILE], recommendation: audit },
}

export const articleSettings = (slug: string): ArticleSettings => ARTICLE_SETTINGS[slug] ?? { related: [] }
