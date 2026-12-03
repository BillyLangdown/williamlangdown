// Implementation guides written in code. They live under /blog alongside the
// Sanity-managed posts and are merged into the blog index and sitemap, so
// there is a single Articles section rather than two competing ones.
export interface Guide {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt?: string
  tags: string[]
  /** Supplied artwork, licensed photography or an original illustration. */
  /** share is a raster copy of a vector cover, for sharing sites. */
  cover: { src: string; alt: string; width: number; height: number; share?: string }
}

export const guides: Guide[] = [
  {
    slug: 'how-much-does-business-workflow-automation-cost-uk',
    title: 'How much does business workflow automation cost in the UK?',
    description:
      'What drives the cost of workflow automation: systems, APIs, data quality, human review, testing, subscriptions and maintenance, with honest guidance on what to expect before you ask for a quote.',
    publishedAt: '2026-10-15',
    updatedAt: '2026-12-03',
    tags: ['Automation', 'Pricing'],
    cover: { src: '/images/article-automation-cost.webp', alt: '', width: 1672, height: 941 },
  },
  {
    slug: 'when-should-a-business-replace-spreadsheets-with-custom-software',
    title: 'When should a business replace spreadsheets with custom software?',
    description:
      'A practical guide to deciding between keeping a spreadsheet, connecting your tools, automating around it or building an internal tool, including warning signs, costs and migration risks.',
    publishedAt: '2026-10-15',
    // Set to the day this rewrite is published.
    updatedAt: '2026-12-03',
    tags: ['Custom software', 'Spreadsheets'],
    cover: { src: '/images/spreadsheet-replacement-guide.webp', alt: 'A laptop, printed documents and a pen on a wooden desk, seen from above', width: 1672, height: 941 },
  },
  {
    slug: 'cleaning-staff-scheduling-spreadsheets',
    title: 'When should a cleaning company replace its staff scheduling spreadsheet?',
    description:
      'A made-up example of arranging cover when a cleaner calls in sick: where the process breaks down, what it might cost in management time and three ways to improve it.',
    // Set to the day it is published.
    publishedAt: '2026-11-30',
    tags: ['Spreadsheets', 'Cleaning'],
    cover: { src: '/images/commercial-cleaning-staff-scheduling.webp', alt: 'A cleaner, seen in silhouette, sweeping the entrance of a commercial building', width: 1672, height: 941 },
  },
  {
    slug: 'excel-vs-property-maintenance-software',
    title: 'Is Excel enough to manage property maintenance and repairs?',
    description:
      'How to judge whether a maintenance spreadsheet is still working, using a made-up lettings agency, an example tracker and a comparison of five ways forward.',
    // Set to the day it is published.
    publishedAt: '2026-11-30',
    tags: ['Spreadsheets', 'Property'],
    cover: { src: '/images/property-maintenance-spreadsheets.webp', alt: 'A row of brick terraced houses with painted front doors under a pale sky', width: 1672, height: 941 },
  },
  {
    slug: 'cost-of-replacing-spreadsheets-with-custom-software',
    title: 'How much does it cost to replace spreadsheets with custom software?',
    description:
      'What drives the cost, how starting and ownership costs differ, and a worked three year example showing why recovered time is not the same as saved cash.',
    // Set to the day it is published.
    publishedAt: '2026-11-30',
    updatedAt: '2026-12-03',
    tags: ['Spreadsheets', 'Pricing'],
    cover: { src: '/images/spreadsheet-replacement-costs.svg', alt: 'Illustration of a large first block followed by repeating smaller layers, with a grid and a rising line', width: 1672, height: 941, share: '/images/spreadsheet-replacement-costs.webp' },
  },
  {
    slug: 'automate-or-replace-business-spreadsheets',
    title: 'Should you automate your spreadsheet or replace it?',
    description:
      'Four ways to deal with a spreadsheet that is causing problems, what decides between them and a step by step guide to choosing what to investigate.',
    // Set to the day it is published.
    publishedAt: '2026-11-30',
    tags: ['Spreadsheets', 'Automation'],
    cover: { src: '/images/automate-or-replace-spreadsheets.svg', alt: 'Illustration of a route from a spreadsheet dividing three ways: back to the sheet, through linked steps or to a new structure', width: 1672, height: 941, share: '/images/automate-or-replace-spreadsheets.webp' },
  },
]

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug)
}
