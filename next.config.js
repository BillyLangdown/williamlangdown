/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      // Consolidation, 2026-11-28 (docs/route-inventory.md). Every destination
      // is final, so there are no chains.
      { source: '/pricing', destination: '/services', permanent: true },
      // Consultancy and support replaced the fixed consultation, 2026-12.
      { source: '/services/technology-consultation', destination: '/services/technology-support', permanent: true },
      { source: '/services/technology-automation', destination: '/services', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      // The free website quiz is retired; it already led people to the audit.
      { source: '/website-check', destination: '/website-audit', permanent: true },
      {
        // The self-initiated redesign concept was withdrawn. The genuine
        // project for the same client replaces it.
        source: '/case-studies/building-ventilation-services-redesign',
        destination: '/case-studies/building-ventilation-services-ltd',
        permanent: true,
      },
      {
        // The Business Automation Review is now the Business Systems Review.
        // One page competes for this intent. Query strings are kept.
        source: '/business-automation-review',
        destination: '/services/business-systems-review',
        permanent: true,
      },
      {
        // Orla now has its own live site; this page no longer exists here.
        source: '/orla',
        destination: 'https://orlabooking.com',
        permanent: false,
      },
      {
        // Starter Websites is moving to Orla. Code kept in place for that
        // migration (see /docs/orla-migration-notes.md), but no longer
        // promoted or reachable from williamlangdown.com.
        source: '/starter',
        destination: '/services/web-digital',
        permanent: true,
      },
      {
        source: '/starter/order',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/starter/:path*',
        destination: '/services/web-digital',
        permanent: true,
      },
      {
        // Low-cost, commodity-priced pages retired as part of the move to
        // an engagement-based model. Working Together explains how ongoing
        // support and smaller pieces of work are now scoped.
        source: '/services/website-audits',
        destination: '/website-audit',
        permanent: true,
      },
      {
        source: '/services/website-support',
        destination: '/services/web-digital',
        permanent: true,
      },
      {
        source: '/services/care-plans',
        destination: '/services/web-digital',
        permanent: true,
      },
      {
        // Growth Websites, Custom Software and Booking Systems & Automation
        // retired as standalone product pages (2026-09; Custom Software has
        // since returned as /services/custom-software). Growth Websites now
        // lives on /services/web-digital, the Web & Digital pathway page.
        // See docs/brand-positioning.md.
        source: '/services/growth-websites',
        destination: '/services/web-digital',
        permanent: true,
      },
      {
        // /services/custom-software is live again (rebuilt 2026-10 as part of
        // the technology and automation repositioning), so no redirect here.
        source: '/services/booking-systems-automation',
        destination: '/services/workflow-automation',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
