import Nav from '@/components/Nav'
import ScreenSnap from '@/components/home/ScreenSnap'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import ClosingCta from '@/components/system/ClosingCta'
import Faq from '@/components/system/Faq'
import RelatedPanels from '@/components/system/RelatedPanels'
import SectionHeading from '@/components/system/SectionHeading'
import TextLink from '@/components/system/TextLink'
import ArticlePreview from '@/components/articles/ArticlePreview'
import { PricingNote } from '@/components/system/PricingSummary'
import { COMMERCIAL_SERVICES } from '@/lib/navigation'
import CapabilityHero from '@/components/capability/CapabilityHero'
import CapabilityPageSection from '@/components/capability/sections'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { innerSectionClass } from '@/components/system/styles'
import { getAllPosts } from '@/lib/articles'
import type { CapabilityContent } from '@/lib/capability/types'
import { breadcrumbSchema, graph, serviceSchema } from '@/lib/schema'

export default async function CapabilityPage({ page }: { page: CapabilityContent }) {
  const all = await getAllPosts()
  const articles = page.articles.flatMap((slug) => all.filter((p) => p.slug.current === slug)).slice(0, 3)
  // Covers only when every one has one, so there are never empty panels.
  const covers = articles.every((p) => p.coverImage || p.localCover)
  const { schemaName, serviceType, description, priceFrom } = page.meta
  const breadcrumb = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: schemaName, path: page.path },
  ])

  return (
    <>
      <JsonLd
        data={
          serviceType
            ? graph(serviceSchema({ name: schemaName, serviceType, description, path: page.path, priceFrom }), breadcrumb)
            : graph(breadcrumb)
        }
      />
      <div className="snap-top"><Nav framedHero /></div>
      <main className="bg-bone">
        {/* One section per screen on desktop, as on the homepage. */}
        <div className="screen screen-first screen-first-short"><CapabilityHero page={page} /></div>

        {page.sections.map((section) => (
          <div key={section.id} className="screen"><CapabilityPageSection section={section} /></div>
        ))}

        <div className="screen">
        {/* Capabilities have no prices of their own. */}
        <section data-nav-theme="light" aria-labelledby="services-heading" className={innerSectionClass}>
          <div className={homeSectionWidthClass}>
            <SectionHeading id="services-heading" title="How I can help your business" intro="Start with whichever fits. None of these requires another." />
            <ul className="mt-6 flex flex-col items-start sm:flex-row sm:flex-wrap sm:gap-x-8">
              {Object.values(COMMERCIAL_SERVICES).map(({ href, label }) => (
                <li key={href}>
                  <TextLink href={href} className="text-ink">
                    {label}
                  </TextLink>
                </li>
              ))}
            </ul>
            <PricingNote className="mt-4 max-w-2xl" />
          </div>
        </section>
        </div>

        <div className="screen"><Faq questions={page.faqs} contained /></div>

        {articles.length > 0 && (
          <div className="screen">
          <section data-nav-theme="light" aria-labelledby="articles-heading" className={innerSectionClass}>
            <div className={homeSectionWidthClass}>
              <SectionHeading id="articles-heading" title="Related articles" action={<TextLink href="/blog">All articles</TextLink>} />
              <ul className={`mt-8 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 ${articles.length > 2 ? 'lg:grid-cols-3' : ''}`}>
                {articles.map((post) => (
                  <li key={post._id} className={covers ? '' : 'border-t border-ink/15 pt-4'}>
                    <ArticlePreview post={post} showCover={covers} as="h3" />
                  </li>
                ))}
              </ul>
            </div>
          </section>
          </div>
        )}

        <div className="screen"><RelatedPanels heading="Related capabilities" items={page.related} /></div>

      </main>
      {/* The closing call to action and the footer share the last screen. */}
      <div className="screen screen-plain">
        <ClosingCta
          heading={page.closing.heading}
          bookingLocation="capability_closing"
          topic={page.topic}
          links={[{ label: 'Send a message', href: page.enquiryHref }]}
        >
          {page.closing.body}
        </ClosingCta>
        <Footer system />
      </div>
      <ScreenSnap />
    </>
  )
}
