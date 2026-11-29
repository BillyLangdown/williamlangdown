import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import BookingCalendar from '@/components/booking/BookingCalendar'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema, graph, personRef } from '@/lib/schema'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass, textLinkClass } from '@/components/system/styles'
import { readEnquiryLink } from '@/lib/enquiry'
import type { Metadata } from 'next'
import { OG_IMAGE } from '@/lib/site'

const title = 'Contact William Langdown | Technology Consultancy'
const description =
  'Contact William Langdown about automation, integrations, AI, custom software or websites. Based in Somerset, working with UK businesses.'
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

const detailClass = `inline-flex min-h-11 items-center text-body text-ink ${textLinkClass}`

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
        <section data-nav-theme="light" aria-labelledby="contact-heading" className={`bg-bone pt-6 md:pt-8 ${heroGutterClass}`}>
          <div className={homeSectionWidthClass}>
            <h1 id="contact-heading" className="text-balance font-display text-section text-ink">
              Let&rsquo;s discuss your business
            </h1>
            <p className="mt-3 max-w-2xl text-lead text-secondary">
              You can book a short conversation or write to me, whichever you find easier. You don&rsquo;t need to know
              which technology or service you need.
            </p>
            <p className="mt-2">
              <a href="#enquiry" className={detailClass}>
                Prefer to send a written enquiry?
              </a>
            </p>
          </div>
        </section>

        <section id="book" data-nav-theme="light" aria-labelledby="book-heading" className={`scroll-mt-16 bg-bone pt-6 md:scroll-mt-4 ${heroGutterClass}`}>
          <div className={homeSectionWidthClass}>
            <h2 id="book-heading" className="text-balance font-display text-title text-ink">
              Book a free 15-minute call
            </h2>
            <p className="mb-4 mt-2 max-w-2xl text-body text-secondary">
              A chance to tell me what&rsquo;s going on, get to know each other and see whether I&rsquo;m the right person
              to help. There&rsquo;s no expectation that you go on to pay for anything.
            </p>
            <BookingCalendar from={link.from} />
          </div>
        </section>

        <section data-nav-theme="light" aria-label="Written enquiry and contact details" className={`bg-bone pb-section-compact pt-[38px] md:pt-[52px] ${heroGutterClass}`}>
          <div className={`${homeSectionWidthClass} grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-16`}>
            <div>
              <p className="text-body text-secondary">If you prefer to write, use the form or contact me directly.</p>

              <ul className="mt-1">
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
              <p className="mt-2 text-support text-secondary">Based in Somerset, working across the UK.</p>
              <p className="mt-4 max-w-md text-support text-secondary">
                If cost is on your mind before you get into detail, the{' '}
                <Link href="/services" className="text-ink underline underline-offset-4 hover:text-terracotta">
                  services page
                </Link>{' '}
                shows what each service costs or starts from.
              </p>
            </div>

            <div id="enquiry" className="scroll-mt-20">
              <ContactForm link={link} />
            </div>
          </div>
        </section>
      </main>
      <Footer system />
    </>
  )
}
