import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import CaseStudyLayout from '@/components/case-study/CaseStudyLayout'
import { CaseSection, Figure, Prose } from '@/components/case-study/blocks'
import BuildingVentilation from '@/components/case-study/content/BuildingVentilation'
import GardenTablecloth from '@/components/case-study/content/GardenTablecloth'
import { sanityMedia, type StudyProps } from '@/components/case-study/content/media'
import { getCaseStudy, getCaseStudies } from '@/lib/queries'
import { urlFor } from '@/sanity/client'
import type { Metadata } from 'next'

export const revalidate = 3600

/** Studies with their own narrative, and the metadata that describes it. */
const NARRATIVES: Record<string, { Study: (props: StudyProps) => React.ReactNode; title: string; description: string }> = {
  'building-ventilation-services-ltd': {
    Study: BuildingVentilation,
    title: 'Building Ventilation Services Case Study | William Langdown',
    description:
      'Rebuilding an established ventilation contractor’s website as a faster headless site its team can manage. Mobile PageSpeed rose from 56 to 98.',
  },
  'the-garden-tablecloth-co': {
    Study: GardenTablecloth,
    title: 'The Garden Tablecloth Co. Case Study | William Langdown',
    description:
      'An audit and redesign of a Wix online shop: finding barriers around trust and the customer journey, and improving the path to purchase.',
  },
}

interface Props {
  params: Promise<{ slug: string }>
}

async function find(slug: string) {
  try {
    return await getCaseStudy(slug)
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = await find(slug)
  if (!study) return {}
  const title = NARRATIVES[slug]?.title ?? `${study.title} | William Langdown`
  const description = NARRATIVES[slug]?.description ?? study.description
  const url = `https://williamlangdown.com/case-studies/${slug}`
  const image = study.coverImage ? urlFor(study.coverImage).width(1200).height(630).url() : undefined
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'William Langdown', locale: 'en_GB', type: 'article', ...(image && { images: [{ url: image, width: 1200, height: 630 }] }) },
    twitter: { card: 'summary_large_image', title, description, ...(image && { images: [image] }) },
  }
}

export async function generateStaticParams() {
  try {
    const studies = await getCaseStudies()
    return studies.map((s) => ({ slug: s.slug.current }))
  } catch {
    return []
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = await find(slug)
  if (!study) notFound()

  const narrative = NARRATIVES[slug]
  if (narrative) return <narrative.Study study={study} />

  // Any study added to Sanity later uses the same template with its own text.
  const cover = sanityMedia(study.coverImage, study.title)
  return (
    <CaseStudyLayout
      slug={slug}
      client={study.client}
      subtitle={study.title}
      description={study.description}
      hero={cover && <Figure media={cover} />}
      overview={{ client: study.client, objectives: [study.description], scope: study.title, services: study.services ?? [] }}
      related={[{ href: '/services', label: 'all services' }]}
      outcome={<p className="max-w-2xl text-body text-bone/85">{study.description}</p>}
    >
      {study.body && (
        <CaseSection id="project" heading="The project">
          <Prose>
            <PortableText value={study.body} />
          </Prose>
        </CaseSection>
      )}
    </CaseStudyLayout>
  )
}
