import Nav from '@/components/Nav'
import ScreenSnap from '@/components/home/ScreenSnap'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import CommercialServices from '@/components/home/CommercialServices'
import ServicesHero from '@/components/services/ServicesHero'
import ExpertiseList, { expertise } from '@/components/services/ExpertiseList'
import HowIWork from '@/components/services/HowIWork'
import ClientProjects from '@/components/services/ClientProjects'
import Faq from '@/components/services/Faq'
import PricingSummary from '@/components/system/PricingSummary'
import ClosingCta from '@/components/system/ClosingCta'
import { breadcrumbSchema, graph, personRef } from '@/lib/schema'
import { OG_IMAGE, absoluteUrl } from '@/lib/site'
import { COMMERCIAL_SERVICES } from '@/lib/navigation'
import { MINIMUM_FEE, REVIEW_FROM } from '@/lib/servicePricing'
import { MESSAGE_HREF } from '@/lib/booking'
import type { Metadata } from 'next'

const title = 'Technology Consultancy for Businesses | William Langdown'
const description =
  'Technology consultancy and support, business systems reviews and implementation projects from an independent consultant in Somerset, working across the UK.'
const url = 'https://williamlangdown.com/services'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [OG_IMAGE], siteName: 'William Langdown', locale: 'en_GB', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

// Mirrors what the page shows. Projects are quoted, so they carry no price.
const offer = (service: { label: string; href: string }, from?: number) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name: service.label, url: absoluteUrl(service.href), provider: personRef },
  ...(from && { priceSpecification: { '@type': 'PriceSpecification', minPrice: from, priceCurrency: 'GBP' } }),
})

const offers = {
  '@type': 'OfferCatalog',
  '@id': `${url}#offers`,
  name: 'Consultancy services',
  itemListElement: [
    offer(COMMERCIAL_SERVICES.support, MINIMUM_FEE),
    offer(COMMERCIAL_SERVICES.systemsReview, REVIEW_FROM),
    offer(COMMERCIAL_SERVICES.implementation),
  ],
}

const capabilities = {
  '@type': 'ItemList',
  '@id': `${url}#expertise`,
  name: 'Areas of expertise',
  itemListElement: expertise.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.name, url: absoluteUrl(e.href) })),
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]), offers, capabilities)}
      />
      <div className="snap-top"><Nav framedHero /></div>
      <main className="bg-bone">
        {/* One section per screen on desktop, as on the homepage. */}
        <div className="screen screen-first screen-first-short"><ServicesHero /></div>
        {/* The homepage's cards, followed by the full pricing. */}
        <div className="screen"><CommercialServices gapAbove /></div>
        <div className="screen"><PricingSummary /></div>
        <div className="screen"><ExpertiseList /></div>
        <div className="screen"><HowIWork /></div>
        <div className="screen"><ClientProjects /></div>
        <div className="screen"><Faq /></div>
      </main>
      {/* The closing call to action and the footer share the last screen. */}
      <div className="screen screen-plain">
        <ClosingCta heading="Not sure what your business needs?" bookingLocation="services_closing" links={[{ label: 'Send a message', href: MESSAGE_HREF }]}>
          You don&rsquo;t need to become a technology expert to work out your next step. In a short, friendly
          conversation, you can tell me what&rsquo;s happening and what you&rsquo;d like to feel more in control of.
        </ClosingCta>
        <Footer system />
      </div>
      <ScreenSnap />
    </>
  )
}
