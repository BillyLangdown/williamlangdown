import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import ClosingCta from '@/components/system/ClosingCta'
import { MESSAGE_HREF } from '@/lib/booking'
import SectionHeading from '@/components/system/SectionHeading'
import TextLink from '@/components/system/TextLink'
import ProjectPreview from '@/components/case-study/ProjectPreview'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass, innerSectionClass, readableBodyClass } from '@/components/system/styles'
import { otherProjects } from '@/lib/projects'
import { breadcrumbSchema, graph, personRef } from '@/lib/schema'
import { absoluteUrl } from '@/lib/site'

export interface CaseStudyShell {
  slug: string
  client: string
  /** The business objective, under the client's name. */
  subtitle: string
  description: React.ReactNode
  /** The project's existing lead image or identity video. */
  hero: React.ReactNode
  overview: {
    client: string
    objectives: string[]
    scope: string
    services: string[]
    year?: string
    liveSite?: { href: string; label: string }
  }
  /** Challenge, requirements, solution and, where supported, implementation. */
  children: React.ReactNode
  /** Navy surface: what was delivered and anything actually measured. */
  outcome: React.ReactNode
  /** Anything that belongs after the outcome, such as client feedback. */
  after?: React.ReactNode
  related: { href: string; label: string }[]
  /** Off where no other published project is comparable. Default on. */
  relatedProjects?: boolean
  /** Replaces the default closing call to action. */
  closing?: { heading: string; body: string; links?: { label: string; href: string }[] }
}

function Detail({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-ink/15 pt-4">
      <dt className="text-label font-semibold text-ink">{term}</dt>
      <dd className={`mt-2 ${readableBodyClass}`}>{children}</dd>
    </div>
  )
}

export default function CaseStudyLayout(study: CaseStudyShell) {
  const path = `/case-studies/${study.slug}`
  const { overview } = study
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Selected work', path: '/case-studies' },
            { name: study.client, path },
          ]),
          { '@type': 'CreativeWork', name: `${study.client}: ${study.subtitle}`, url: absoluteUrl(path), author: personRef, inLanguage: 'en-GB' },
        )}
      />
      <Nav />
      <main className="bg-bone">
        <header data-nav-theme="light" className={`bg-bone pb-8 pt-6 md:pt-8 ${heroGutterClass}`}>
          <div className={`${homeSectionWidthClass} max-w-3xl text-center`}>
            <h1 className="text-balance font-display text-page text-ink">{study.client}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-balance text-card-title font-semibold text-ink">{study.subtitle}</p>
            <p className="mx-auto mt-3 max-w-2xl text-lead text-secondary">{study.description}</p>
          </div>
        </header>

        {/* Inset like the other page heroes, shown whole. */}
        <div className={`bg-bone ${heroGutterClass}`}>
          <div className={homeSectionWidthClass}>{study.hero}</div>
        </div>

        <section data-nav-theme="light" aria-labelledby="overview-heading" className={innerSectionClass}>
          <div className={homeSectionWidthClass}>
            <h2 id="overview-heading" className="sr-only">
              Project overview
            </h2>
            <dl className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              <Detail term="Client">{overview.client}</Detail>
              <Detail term="Business objectives">
                <ul className="space-y-2">
                  {overview.objectives.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </Detail>
              <Detail term="Project scope">{overview.scope}</Detail>
              <Detail term="Services delivered">
                {overview.services.join(', ')}
                {overview.year && <span className="mt-2 block">Year: {overview.year}</span>}
                {overview.liveSite && (
                  <a href={overview.liveSite.href} target="_blank" rel="noopener noreferrer" className="mt-2 block text-ink underline underline-offset-4 hover:text-terracotta">
                    {overview.liveSite.label}
                  </a>
                )}
              </Detail>
            </dl>
          </div>
        </section>

        {study.children}

        <section data-nav-theme="dark" aria-labelledby="outcome-heading" className={`bg-navy py-12 md:py-16 ${heroGutterClass}`}>
          <div className={homeSectionWidthClass}>
            <h2 id="outcome-heading" className="font-display text-section text-bone">
              The outcome
            </h2>
            <div className="mt-8 space-y-12">{study.outcome}</div>
          </div>
        </section>

        {study.after}

        {study.relatedProjects !== false && (
        <section data-nav-theme="light" aria-labelledby="more-projects-heading" className={innerSectionClass}>
          <div className={homeSectionWidthClass}>
            <SectionHeading id="more-projects-heading" title="Related projects" action={<TextLink href="/case-studies">All selected work</TextLink>} />
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
              {otherProjects(study.slug).map((project) => (
                <li key={project.slug}>
                  <ProjectPreview project={project} as="h3" />
                </li>
              ))}
            </ul>
            <p className={`mt-8 ${readableBodyClass}`}>
              Related services:{' '}
              {study.related.map((link, i) => (
                <span key={link.href}>
                  {i > 0 && (i === study.related.length - 1 ? ' and ' : ', ')}
                  <a href={link.href} className="text-ink underline underline-offset-4 hover:text-terracotta">
                    {link.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>
        </section>
        )}

        <ClosingCta
          heading={study.closing?.heading ?? 'What does your business need to solve?'}
          bookingLocation="case_study_closing"
          links={study.closing?.links ?? [{ label: 'Send a message', href: MESSAGE_HREF }, { label: 'View services', href: '/services' }]}
        >
          {study.closing?.body ?? 'Tell me what you are trying to achieve and what is getting in the way, and I will say whether I can help.'}
        </ClosingCta>
      </main>
      <Footer system />
    </>
  )
}

/** Delivered work in ruled columns on the outcome's navy. */
export function Delivered({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="border-t border-bone/20 pt-4">
          <h3 className="text-panel-title font-semibold text-bone">{item.title}</h3>
          <p className="mt-2 text-body text-bone/85">{item.body}</p>
        </li>
      ))}
    </ul>
  )
}
