import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ContactOptions from '@/components/contact/ContactOptions'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema, graph, personRef } from '@/lib/schema'
import { heroGutterClass, textLinkClass } from '@/components/system/styles'
import { readEnquiryLink } from '@/lib/enquiry'
import type { Metadata } from 'next'
import { OG_IMAGE } from '@/lib/site'

const title = 'Contact William Langdown | Technology Consultancy'
const description =
  'Contact William Langdown about software problems, technology advice, automation or custom software. Based in Somerset, working with UK businesses.'
const url = 'https://williamlangdown.com/contact'

// One canonical for every ?service= and ?topic= variant.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [OG_IMAGE], siteName: 'William Langdown', locale: 'en_GB', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

interface Props {
  searchParams: Promise<{ service?: string | string[]; topic?: string | string[]; from?: string | string[] }>
}

const detailClass = `inline-block py-2 text-body text-ink ${textLinkClass}`

export default async function ContactPage({ searchParams }: Props) {
  const link = readEnquiryLink(await searchParams)

  return (
    <>
      <JsonLd
        data={graph(breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]), {
          '@type': 'ContactPage',
          url,
          name: title,
          mainEntity: personRef,
        })}
      />
      <Nav />
      <main className="bg-bone">
        <section data-nav-theme="light" aria-labelledby="contact-heading" className={`bg-bone pb-section-compact pt-6 md:pt-12 ${heroGutterClass}`}>
          <div className="mx-auto max-w-3xl">
            <h1 id="contact-heading" className="text-balance font-display text-section text-ink">
              Let&rsquo;s discuss your business
            </h1>
            <p className="mb-8 mt-3 text-lead text-secondary">
              Book a free 20-minute call or send me a message. It’s fine if you don’t know what the answer is yet.
            </p>

            <ContactOptions link={link} />

            <p className="mt-6 text-body text-secondary">
              I reply within one business day. We talk it through, and you get the next step and the likely cost
              before anything starts.
            </p>

            <div className="mt-8 border-t border-ink/10 pt-4">
              <p className="text-body text-secondary">Or contact me directly:</p>
              <ul className="flex flex-col items-start sm:flex-row sm:gap-8">
                <li>
                  <a href="mailto:hello@williamlangdown.com" className={detailClass}>
                    hello@williamlangdown.com
                  </a>
                </li>
                <li>
                  <a href="tel:+447446856927" className={detailClass}>
                    +44 7446 856927
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer system />
    </>
  )
}
