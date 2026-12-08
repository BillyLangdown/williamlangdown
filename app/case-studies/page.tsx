import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import ClosingCta from '@/components/system/ClosingCta'
import { MESSAGE_HREF } from '@/lib/booking'
import ProjectPreview from '@/components/case-study/ProjectPreview'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass, innerSectionClass } from '@/components/system/styles'
import { PROJECTS } from '@/lib/projects'
import { breadcrumbSchema, graph } from '@/lib/schema'
import { OG_IMAGE, absoluteUrl } from '@/lib/site'
import type { Metadata } from 'next'

const url = 'https://williamlangdown.com/case-studies'
const title = 'Selected Work and Case Studies | William Langdown'
const description =
  'Client projects where research, design and technology were used to address real business requirements, from online booking and email infrastructure to website performance.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [OG_IMAGE], siteName: 'William Langdown', locale: 'en_GB', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function CaseStudiesPage() {
  const [featured, ...rest] = PROJECTS
  return (
    <>
      <JsonLd
        data={graph(breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Selected work', path: '/case-studies' }]), {
          '@type': 'ItemList',
          itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: absoluteUrl(`/case-studies/${p.slug}`) })),
        })}
      />
      <Nav />
      <main className="bg-bone">
        <header data-nav-theme="light" className={`bg-bone pt-6 text-center md:pt-8 ${heroGutterClass}`}>
          <div className={homeSectionWidthClass}>
            <h1 className="font-display text-section text-ink">Selected work</h1>
            <p className="mx-auto mt-3 max-w-2xl text-balance text-lead text-secondary">
              A selection of projects where research, design and technology have been used to address real business
              requirements.
            </p>
          </div>
        </header>

        <section data-nav-theme="light" aria-label="Featured project" className={`bg-bone py-8 md:py-12 ${heroGutterClass}`}>
          <div className={homeSectionWidthClass}>
            <ProjectPreview project={featured} featured priority />
          </div>
        </section>

        <section data-nav-theme="light" aria-label="More projects" className={innerSectionClass}>
          <ul className={`${homeSectionWidthClass} grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2`}>
            {rest.map((project) => (
              <li key={project.slug}>
                <ProjectPreview project={project} />
              </li>
            ))}
          </ul>
        </section>

        <ClosingCta heading="What does your business need to solve?" bookingLocation="case_study_closing" links={[{ label: 'Send a message', href: MESSAGE_HREF }, { label: 'View services', href: '/services' }]}>
          Tell me what you are trying to achieve and what is getting in the way, and I will say whether I can help.
        </ClosingCta>
      </main>
      <Footer system />
    </>
  )
}
