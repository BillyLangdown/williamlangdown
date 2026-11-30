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
const CLEANING = 'cleaning-staff-scheduling-spreadsheets'
const PROPERTY = 'excel-vs-property-maintenance-software'
const REPLACE_COST = 'cost-of-replacing-spreadsheets-with-custom-software'
const AUTOMATE = 'automate-or-replace-business-spreadsheets'
const SPREADSHEET_SERVICE = { href: '/services/spreadsheet-replacement', label: 'How I help with spreadsheet processes' }
const AGENTIC = 'agentic-ai-and-the-small-business-admin-problem'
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
    related: [AUTOMATE, REPLACE_COST, CLEANING],
    recommendation: {
      heading: 'Not sure whether to replace it?',
      body: 'If you’re unsure whether your business needs to replace its spreadsheets or simply improve how they’re used, I’m happy to talk through your current process and help you understand the next steps.',
      ...SPREADSHEET_SERVICE,
    },
  },
  [CLEANING]: {
    metaTitle: 'Cleaning Staff Scheduling Spreadsheet: When to Replace It',
    metaDescription: 'Cleaning company cover in practice: sick calls, confirmations, management time and whether to improve your spreadsheet, buy software or automate.',
    related: [AUTOMATE, REPLACE_COST],
    recommendation: {
      heading: 'Is arranging cover taking up your mornings?',
      body: 'Tell me what happens in your business when someone calls in sick. You don’t need to know whether the answer is a tidier process or different software.',
      ...SPREADSHEET_SERVICE,
    },
  },
  [PROPERTY]: {
    metaTitle: 'Excel vs Property Maintenance Software: Is Excel Enough?',
    metaDescription: 'Is Excel enough to manage property repairs? An example tracker, a repair process diagram and a fair comparison of software and other options.',
    related: [AUTOMATE, SPREADSHEETS],
    recommendation: {
      heading: 'Struggling to see where repairs stand?',
      body: 'We can talk through how a repair moves through your agency today and what would need to change, whether or not that involves new software.',
      ...SPREADSHEET_SERVICE,
    },
  },
  [REPLACE_COST]: {
    metaTitle: 'Cost to Replace Spreadsheets With Custom Software',
    metaDescription: 'What affects the cost of replacing a spreadsheet, how ownership costs differ and a worked example for judging whether it is worth the money.',
    related: [AUTOMATE, SPREADSHEETS],
    recommendation: {
      heading: 'Weighing up an investment?',
      body: 'If you have a process in mind, we can talk about what you would want it to change and whether it is worth spending anything on yet.',
      href: '/services/business-systems-review',
      label: 'About the business systems review',
    },
  },
  [AUTOMATE]: {
    metaTitle: 'Should You Automate Your Spreadsheet or Replace It?',
    metaDescription: 'Compare keeping, automating and replacing a business spreadsheet, with practical considerations, examples and a step by step decision guide.',
    related: [SPREADSHEETS, REPLACE_COST],
    recommendation: {
      heading: 'Still not sure which route fits?',
      body: 'Bring the spreadsheet that is causing you trouble and we’ll talk through how it is used. There’s no need to choose a tool first.',
      ...SPREADSHEET_SERVICE,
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
    related: [COST, SPREADSHEETS],
    recommendation: {
      heading: 'Thinking about AI for your own admin?',
      body: 'I look at the task first, including whether conventional automation would be more reliable than AI.',
      href: '/services/ai-implementation',
      label: 'Practical AI implementation',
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
