/* The published client projects, as the listing and each case study's
   related projects show them. Images are existing project assets at their own
   proportions. */
export interface Project {
  slug: string
  name: string
  objective: string
  summary: string
  image: { src: string; alt: string; width: number; height: number }
}

export const PROJECTS: Project[] = [
  {
    slug: 'planning-enforcement-advisory',
    name: 'The Planning Enforcement Advisory',
    objective: 'Building customer trust and simplifying the consultation booking process.',
    summary: 'A new consultancy needed a credible presence and a straightforward way for prospective clients to book and pay for a consultation.',
    image: {
      src: '/images/pea-situation-mockups.png',
      alt: 'The Planning Enforcement Advisory on device: the notice explainer, situation router, PCN steps and site navigation',
      width: 1536,
      height: 1024,
    },
  },
  {
    slug: 'informed-decisions',
    name: 'Informed Decisions',
    objective: 'Untangling a fragmented business email infrastructure.',
    summary: 'Rejected emails, spam and missing website enquiries traced across three providers, and active email brought together in Microsoft 365.',
    image: {
      src: '/images/informed-decisions-email-map.png',
      alt: 'Before and after diagrams of the business email setup: email routed to Fasthosts with two support@ mailboxes and missing DNS records, then active email in Microsoft 365 with Fasthosts kept for old email',
      width: 1536,
      height: 1024,
    },
  },
  {
    slug: 'building-ventilation-services-ltd',
    name: 'Building Ventilation Services',
    objective: 'Improving the performance and effectiveness of an established business’s digital infrastructure.',
    summary: 'A slow, hard to manage website rebuilt so customers can find information and the team can keep adding to it.',
    image: { src: '/images/old-bvs-mockup.jpg', alt: 'The Building Ventilation Services website, shown on a laptop', width: 1536, height: 1024 },
  },
  {
    slug: 'the-garden-tablecloth-co',
    name: 'The Garden Tablecloth Co.',
    objective: 'Identifying customer journey barriers and improving the path to purchase.',
    summary: 'An audit found where an online shop was failing to show the trust its sales history had earned, and the redesign addressed it.',
    image: { src: '/images/tctgc-mockup.jpg', alt: 'The Garden Tablecloth Co. website, shown on a laptop', width: 1536, height: 1024 },
  },
]

export const otherProjects = (slug: string) => PROJECTS.filter((p) => p.slug !== slug)

/** Withdrawn from the public site. Its source is kept, and the URL redirects
    (next.config.js). */
export const WITHDRAWN_CASE_STUDIES = ['building-ventilation-services-redesign']
