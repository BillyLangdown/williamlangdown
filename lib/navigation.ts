// The site's information architecture. Navigation, footer and the homepage
// service cards read their destinations from here.

export interface NavLink {
  href: string
  label: string
}

/** Desktop and mobile primary navigation. The wordmark covers the homepage. */
export const PRIMARY_NAV: NavLink[] = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Articles' },
  { href: '/contact', label: 'Contact' },
]

// The three commercial services, under the /services hub. The homepage and
// Services cards, the footer and the service pages all link from here.
export const COMMERCIAL_SERVICES = {
  support: {
    label: 'Technology Consultancy & Support',
    href: '/services/technology-support',
  },
  systemsReview: {
    label: 'Business Systems Review',
    href: '/services/business-systems-review',
  },
  implementation: {
    label: 'Technology Implementation Projects',
    href: '/services/technology-implementation',
  },
}

/** Supporting capabilities. Detail pages, not separate commercial products. */
export const CAPABILITIES: NavLink[] = [
  { href: '/services/workflow-automation', label: 'Workflow automation' },
  { href: '/services/software-integrations', label: 'Software integrations' },
  { href: '/services/ai-implementation', label: 'AI implementation' },
  { href: '/services/custom-software', label: 'Custom software and internal tools' },
  { href: '/services/web-digital', label: 'Websites and digital' },
]
