import CaseStudyLayout, { Delivered } from '@/components/case-study/CaseStudyLayout'
import { CaseSection, Figure, HalfFigure, Panel, Prose, RuledList, Split, Statement, SubHeading, caseSplitClass } from '@/components/case-study/blocks'
import ReviewSection from '@/components/ReviewSection'
import { sanityMedia, type StudyProps } from '@/components/case-study/content/media'

/* Paragraphs are the published case study's own. Images come from Sanity. */
export default function BuildingVentilation({ study }: StudyProps) {
  const cover = sanityMedia(study.coverImage, 'Building Ventilation Services homepage, shown on a laptop')
  const before = sanityMedia(study.beforeImage, 'The Building Ventilation Services website before the rebuild')
  const after = sanityMedia(study.afterImage, 'The rebuilt Building Ventilation Services website')

  return (
    <CaseStudyLayout
      slug="building-ventilation-services-ltd"
      client="Building Ventilation Services"
      subtitle="Improving the performance and effectiveness of an established business’s digital infrastructure."
      description="A full redesign for a 40-year-old ventilation contractor, moving from a slow WordPress build to a fast headless site."
      hero={cover && <Figure media={cover} priority />}
      overview={{
        client: 'Building Ventilation Services Ltd, an established ventilation contractor.',
        objectives: [
          'Represent the business properly.',
          'Make things easier for customers.',
          'Give the business room to grow.',
        ],
        scope: 'Review of the existing site, content and use, restructure, redesign, a headless rebuild and content management.',
        services: ['Audit', 'Design', 'Build'],
        liveSite: { href: 'https://www.bvs-ltd.co.uk', label: 'bvs-ltd.co.uk' },
      }}
      related={[
        { href: '/services/custom-software', label: 'custom software' },
        { href: '/services/web-digital', label: 'website design and development' },
      ]}
      outcome={
        <>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-16">
            <div className="max-w-xl space-y-4 text-body text-bone/85">
              <p>
                Performance was the clearest win. The old site scored 56 out of 100 on mobile and 69 out of 100 on desktop for
                Google PageSpeed. The new one hits 98 on mobile and a perfect 100 on desktop, a genuinely faster site for
                visitors, and a better technical base for search.
              </p>
              <p>
                For a customer looking up a service, a case study or technical information, a faster page means less waiting,
                particularly on a phone. These scores measure page performance. They are not evidence of more enquiries or
                revenue.
              </p>
            </div>
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {[
                { value: '56 to 98', label: 'Mobile PageSpeed' },
                { value: '69 to 100', label: 'Desktop PageSpeed' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col-reverse border-t border-bone/20 pt-4">
                  <dt className="mt-1 text-support text-bone/85">{s.label}</dt>
                  <dd className="text-figure font-semibold tabular-nums text-bone">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Delivered
            items={[
              { title: 'Information customers can find', body: 'Services, industries, case studies and technical information organised so they can be reached without digging around.' },
              { title: 'Content the team manages', body: 'Case studies, blog posts, services and product information can be added without a full rebuild.' },
            ]}
          />
          <p className="max-w-2xl font-display text-title text-bone">
            The result is a fast, modern website that actually reflects the quality of BVS&rsquo;s work, makes life easier for
            potential customers, and gives them a platform they can keep building on.
          </p>
        </>
      }
      after={<ReviewSection />}
    >
      <CaseSection id="challenge" heading="The business challenge">
        <div className={caseSplitClass}>
          <Statement>Build something that actually represented the business properly, made things easier for customers, and gave them room to grow.</Statement>
          <Prose>
            <p>
              BVS already had a solid reputation, but their old WordPress site, built on Divi, had become slow, hard to manage,
              and didn&rsquo;t reflect the quality of their work or the specialist sectors they operate in. The goal was
              simple: build something that actually represented the business properly, made things easier for customers, and
              gave them room to grow.
            </p>
          </Prose>
        </div>
        {before && <Figure media={before} framed caption="The previous website." />}
      </CaseSection>

      <CaseSection id="requirements" heading="Understanding the requirements" surface="tint">
        <div className={caseSplitClass}>
          <Prose>
            <p>
              I started with a full review of the existing site, the content, and how people actually used it. I reorganised
              the structure so customers could find services, industries, case studies, and technical information without
              digging around for it, and built the content with SEO in mind so BVS had a real shot at ranking for the HVAC and
              mechanical services searches that matter to them.
            </p>
          </Prose>
          <RuledList
            items={[
              { title: 'The brief', body: 'A site that loaded fast, ranked, and spoke to the people who actually commission ventilation work.' },
              { title: 'Who it needed to speak to', body: 'Facilities managers, estates teams and M&E consultants, not a general audience.' },
              { title: 'Limitations of the existing site', body: 'Slow, hard to manage, and not reflecting the quality of the work or the specialist sectors the business operates in.' },
            ]}
          />
        </div>
      </CaseSection>

      <CaseSection id="solution" heading="Developing the solution">
        <Panel>
          <div className={caseSplitClass}>
            <SubHeading>The biggest technical decision</SubHeading>
            <Prose>
              <p>
                The biggest technical decision was moving away from a traditional Divi WordPress build while keeping things
                simple for the BVS team to manage day to day. I went with a headless setup: a fast React frontend on top of
                WordPress as the CMS, so they kept the familiar WordPress editing experience along with the performance and
                security of a modern build.
              </p>
              <p>
                That mattered on both sides: customers get a faster site, and the people updating it did not have to learn a new
                system to get it.
              </p>
            </Prose>
          </div>
        </Panel>
        {after && <Figure media={after} framed caption="The rebuilt website." />}
      </CaseSection>

      <CaseSection id="implementation" heading="Implementation" surface="tint">
        <Split
          title="Content the business can keep building"
          aside={
            <HalfFigure
              media={{ src: '/images/bvs-service-after-2.jpg', alt: 'The Building Ventilation Services website, built as a React front end on WordPress', width: 2000, height: 1147 }}
              framed
            />
          }
        >
          <p>
            I also rebuilt how they manage case studies, blog posts, services, and product information, so BVS can keep adding
            to the site as the business grows without needing a full rebuild again.
          </p>
        </Split>
      </CaseSection>
    </CaseStudyLayout>
  )
}
