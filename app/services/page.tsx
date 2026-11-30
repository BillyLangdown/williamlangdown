import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import CommercialServices from '@/components/home/CommercialServices'
import ServicesHero from '@/components/services/ServicesHero'
import ExpertiseList, { expertise } from '@/components/services/ExpertiseList'
import HowIWork from '@/components/services/HowIWork'
import ClientProjects from '@/components/services/ClientProjects'
import Faq from '@/components/services/Faq'
import ClosingCta from '@/components/system/ClosingCta'
import { breadcrumbSchema, graph, personRef } from '@/lib/schema'
import { OG_IMAGE, absoluteUrl } from '@/lib/site'
import { COMMERCIAL_SERVICES } from '@/lib/navigation'
import { IMPLEMENTATION_FROM, currentPrice, introOffers } from '@/lib/servicePricing'
import { MESSAGE_HREF } from '@/lib/booking'
import type { Metadata } from 'next'

const title = 'Technology Consultancy & Automation Services | William Langdown'
const description =
  'Technology consultation, business systems reviews and implementation from an independent consultant in Somerset, working with businesses across the UK.'
const url = 'https://williamlangdown.com/services'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [OG_IMAGE], siteName: 'William Langdown', locale: 'en_GB', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

// Mirrors what the page shows. Prices come from the same data as the cards.
const offer = (service: { label: string; href: string }, price: { price: number } | { from: number }) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name: service.label, url: absoluteUrl(service.href.split('?')[0]), provider: personRef },
  ...('price' in price
    ? { price: price.price, priceCurrency: 'GBP' }
    : { priceSpecification: { '@type': 'PriceSpecification', minPrice: price.from, priceCurrency: 'GBP' } }),
})

const offers = {
  '@type': 'OfferCatalog',
  '@id': `${url}#offers`,
  name: 'Consultancy services',
  itemListElement: [
    offer(COMMERCIAL_SERVICES.consultation, { price: currentPrice(introOffers.consultation) }),
    offer(COMMERCIAL_SERVICES.systemsReview, { price: currentPrice(introOffers.systemsReview) }),
    offer(COMMERCIAL_SERVICES.implementation, { from: IMPLEMENTATION_FROM }),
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
      <Nav />
      <main className="bg-bone">
        <ServicesHero />
        {/* The homepage's own component, unchanged. */}
        <CommercialServices />
        <ExpertiseList />
        <HowIWork />
        <ClientProjects />
        <Faq />
        <ClosingCta heading="Not sure what your business needs?" bookingLocation="services_closing" links={[{ label: 'Send a message', href: MESSAGE_HREF }]}>
          You don&rsquo;t need to become a technology expert to work out your next step. In a short, friendly
          conversation, you can tell me what&rsquo;s happening and what you&rsquo;d like to feel more in control of.
        </ClosingCta>
      </main>
      <Footer system />
    </>
  )
}
