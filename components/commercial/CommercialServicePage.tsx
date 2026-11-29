import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import ClosingCta from '@/components/system/ClosingCta'
import Faq from '@/components/system/Faq'
import RelatedPanels from '@/components/system/RelatedPanels'
import ServiceHero from '@/components/commercial/ServiceHero'
import ServiceSection from '@/components/commercial/sections'
import { SERVICE_SUMMARIES } from '@/lib/commercial/summaries'
import type { CommercialService } from '@/lib/commercial/types'
import { breadcrumbSchema, graph, personRef } from '@/lib/schema'
import { IMPLEMENTATION_FROM, UX_AUDIT_PRICE, currentPrice, introOffers } from '@/lib/servicePricing'
import { absoluteUrl } from '@/lib/site'

export default function CommercialServicePage({ service }: { service: CommercialService }) {
  const others = Object.entries(SERVICE_SUMMARIES).filter(([key]) => key !== service.key)
  const url = absoluteUrl(service.path)
  const price =
    service.key === 'implementation'
      ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: IMPLEMENTATION_FROM, priceCurrency: 'GBP' } }
      : { price: service.key === 'websiteAudit' ? UX_AUDIT_PRICE : currentPrice(introOffers[service.key]), priceCurrency: 'GBP' }

  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path: service.path },
          ]),
          {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: service.title,
            serviceType: service.meta.serviceType,
            description: service.meta.description,
            url,
            provider: personRef,
            areaServed: { '@type': 'Country', name: 'United Kingdom' },
            offers: { '@type': 'Offer', url, ...price },
          },
        )}
      />
      <Nav />
      <main className="bg-bone">
        <ServiceHero service={service} />

        {service.sections.map((section) => (
          <ServiceSection key={section.id} section={section} />
        ))}

        <Faq questions={service.faqs} contained />

        <RelatedPanels {...(service.related ?? { heading: 'Other ways I can help', items: others.map(([, other]) => other) })} />

        <ClosingCta heading={service.closing.heading} cta={service.cta} href={service.enquiryHref} callOption={service.callOption}>
          {service.closing.body}
        </ClosingCta>
      </main>
      <Footer system />
    </>
  )
}
