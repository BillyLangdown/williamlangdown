import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import FeaturedProject from '@/components/FeaturedProject'
import ScreenSnap from '@/components/home/ScreenSnap'
import IntroVideo from '@/components/home/IntroVideo'
import BusinessToolkit from '@/components/home/BusinessToolkit'
import CommercialServices from '@/components/home/CommercialServices'
import Insights from '@/components/home/Insights'
import SecondaryWork from '@/components/SecondaryWork'
import ReviewSection from '@/components/ReviewSection'
import AboutSection from '@/components/AboutSection'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { IMPLEMENTATION_FROM, UX_AUDIT_PRICE, currentPrice, formatPrice, introOffers } from '@/lib/servicePricing'
import { OG_IMAGE } from '@/lib/site'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Workflow Automation & Software Consultant | William Langdown',
  description: 'Independent consultant in Somerset working UK-wide. Workflow automation, software integrations, practical AI and custom software, plus websites and UX.',
  alternates: { canonical: 'https://williamlangdown.com' },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Workflow Automation & Software Consultant | William Langdown',
    description: 'Independent consultant in Somerset working UK-wide. Workflow automation, software integrations, practical AI and custom software, plus websites and UX.',
    url: 'https://williamlangdown.com',
    siteName: 'William Langdown',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Workflow Automation & Software Consultant | William Langdown',
    description: 'Independent consultant in Somerset working UK-wide. Workflow automation, software integrations, practical AI and custom software, plus websites and UX.',
  },
}

const svc = (name: string, description: string, path: string) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name, description, url: `https://williamlangdown.com${path}` },
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://williamlangdown.com/#website',
      url: 'https://williamlangdown.com',
      name: 'William Langdown',
      inLanguage: 'en-GB',
      publisher: { '@id': 'https://williamlangdown.com/#person' },
    },
    {
      '@type': 'Person',
      '@id': 'https://williamlangdown.com/#person',
      name: 'William Langdown',
      url: 'https://williamlangdown.com',
      jobTitle: 'Independent Technology, Automation & Digital Consultant',
      description: 'Independent consultant combining professional software development with a background in advertising and branding, helping businesses make better use of technology.',
      email: 'hello@williamlangdown.com',
      knowsAbout: ['Workflow Automation', 'Software Integration', 'Software Development', 'Applied AI', 'Web Development', 'UX', 'Branding'],
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://williamlangdown.com/#service',
      name: 'William Langdown',
      url: 'https://williamlangdown.com',
      description: 'Workflow automation, software integrations, practical AI implementation, custom software, website development, UX and branding for UK businesses. Based in Somerset, working locally and remotely across the UK.',
      founder: { '@id': 'https://williamlangdown.com/#person' },
      telephone: '+44 7446 856927',
      email: 'hello@williamlangdown.com',
      // Service-area business: locality only, no street address or
      // coordinates, because no public premises are advertised.
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Taunton',
        addressRegion: 'Somerset',
        addressCountry: 'GB',
      },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Somerset' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
      knowsAbout: ['Workflow Automation', 'Software Integration', 'Software Development', 'Applied AI', 'Web Development', 'UX', 'Conversion Optimisation', 'Branding'],
      sameAs: [
        'https://maps.app.goo.gl/VZHrkX1MiGsbeMy17', // Google Business Profile
        // TODO: add LinkedIn profile URL
      ],
      // aggregateRating intentionally omitted: no genuine aggregate review
      // source is wired up (one on-site client review is not an aggregate).
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: [
          svc('Workflow automation', 'Automating repetitive business processes such as enquiry routing, follow-ups, onboarding, documents and reporting. Implementations typically start from £1,500.', '/services/workflow-automation'),
          svc('Software integrations', 'Connecting existing business software so data is entered once and stays consistent.', '/services/software-integrations'),
          svc('Practical AI implementation', 'AI for specific tasks such as document processing, triage and drafting, with human approval.', '/services/ai-implementation'),
          svc('Custom software and internal tools', 'Dashboards, administrative systems and tools for work off-the-shelf software does not cover.', '/services/custom-software'),
          svc('Business Systems Review', `A focused review of one agreed system or workflow with a written report of prioritised recommendations. ${formatPrice(currentPrice(introOffers.systemsReview))}, credited against implementation commissioned within 60 days.`, '/services/business-systems-review'),
          svc('Technology Consultation', 'Independent advice: a one-hour consultation, follow-up research and a written action plan.', '/services/technology-consultation'),
          svc('Technology Implementation', `Individually scoped implementation, with projects starting from ${formatPrice(IMPLEMENTATION_FROM)}.`, '/services/technology-implementation'),
          svc('UX & Conversion Audit', `A recorded review of how well a website communicates, builds trust and helps visitors get in touch. ${formatPrice(UX_AUDIT_PRICE)}.`, '/website-audit'),
        ],
      },
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav isHome />
      <main>
        <Hero />
        <div className="screen"><IntroVideo /></div>
        <div className="screen"><BusinessToolkit /></div>
        {/* Plain: on phones the calculator's band above already separates it. */}
        <div className="screen screen-plain"><CommercialServices /></div>

        {/* Everything from here down is the established homepage. */}

        <div className="screen">
        <FeaturedProject
  name="The Planning Enforcement Advisory"
  client="Planning enforcement consultancy"
  tags={['Strategy', 'Brand', 'UX/UI', 'Development']}
  context="A new identity and mobile-first digital experience for a specialist planning enforcement consultancy, designed to make a complex process feel clear and approachable."
  image={{
    src: '/images/pea-her0-mockup-2.png',
    alt: 'The Planning Enforcement Advisory homepage hero mockup',
    width: 1024,
    height: 1536,
  }}
  detail={{
    src: '/images/pea-what-is-pnc-mockup.png',
    alt: 'The Planning Enforcement Advisory notice explainer: "What is a Planning Contravention Notice?"',
    width: 1023,
    height: 970,
  }}
  video={{
    src: '/videos/pea-lockup.mp4',
    poster: '/images/pea-logo-poster-1200.webp',
    width: 2400,
    height: 1500,
    alt: 'The Planning Enforcement Advisory: animated identity mark',
  }}
  href="/case-studies/planning-enforcement-advisory"
  ctaLabel="Read case study"
/>
        </div>

        {/* Optional section: self-contained, delete the line to remove it. */}
        <div className="screen"><Insights /></div>

        <div className="screen"><SecondaryWork /></div>

        <div className="screen"><ReviewSection /></div>

        <div className="screen screen-plain"><AboutSection /></div>
      </main>
      {/* The closing call to action and the footer share the last screen. */}
      <div className="screen screen-plain">
        <CTABanner
          heading="Have a project in mind?"
          description="If you're not quite sure where to start, we can talk about your business and see whether I'm the right person to help."
          bookingLocation="home_closing"
          system
        />
        <Footer system />
      </div>
      <ScreenSnap />
    </>
  )
}
