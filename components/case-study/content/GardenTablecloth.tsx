import CaseStudyLayout, { Delivered } from '@/components/case-study/CaseStudyLayout'
import { CaseSection, Columns, Figure, Panel, Prose, RuledList, Split, Statement, SubHeading, caseSplitClass } from '@/components/case-study/blocks'
import { sanityMedia, type StudyProps } from '@/components/case-study/content/media'

const DOCUMENTS = [
  { label: 'Read the audit (PDF)', href: 'https://drive.google.com/file/d/19IW7M48vi-wKFnOmKjuXjzHitQ54JZ7l/view?usp=drive_link' },
  { label: 'Watch the video audit', href: 'https://drive.google.com/file/d/128iS1FD9bUGXV0egfx2AJaW_-l6sP9Kk/view?usp=drive_link' },
  { label: 'Redesign and rationale sheet', href: 'https://drive.google.com/drive/folders/1ItA0L7WBK71Icea1CoQjpaSILAjAVaGW?usp=sharing' },
]

const bullets = (items: string[]) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
)

/* Narrative paragraphs are the published case study's own. Research and
   recommendations are drawn from the linked audit and design rationale. Images
   come from Sanity. */
export default function GardenTablecloth({ study }: StudyProps) {
  const cover = sanityMedia(study.coverImage, 'The Garden Tablecloth Co. homepage, shown on a laptop')
  const before = sanityMedia(study.beforeImage, 'The Garden Tablecloth Co. website before the redesign')
  const after = sanityMedia(study.afterImage, 'The redesigned Garden Tablecloth Co. website')

  return (
    <CaseStudyLayout
      slug="the-garden-tablecloth-co"
      client="The Garden Tablecloth Co."
      subtitle="Identifying customer journey barriers and improving the path to purchase."
      description="A growing eCommerce brand with proven Etsy success. I audited and redesigned their independent store to match the trust their track record had already earned."
      hero={cover && <Figure media={cover} priority />}
      overview={{
        client: 'The Garden Tablecloth Co., an online tablecloth shop with an Etsy sales history.',
        objectives: [
          'Show the trust the track record had already earned.',
          'Make the brand consistent from page to page.',
          'Remove barriers across the buying journey.',
        ],
        scope: 'Audit, conversion-led redesign and implementation in the existing Wix site.',
        services: ['UX Audit', 'Conversion Rate Optimisation', 'eCommerce Web Design', 'Wix Development'],
      }}
      related={[
        { href: '/services/web-digital', label: 'website design and development' },
        { href: '/website-audit', label: 'the UX & Conversion Audit' },
      ]}
      outcome={
        <>
          <Delivered
            items={[
              { title: 'Credibility from the first impression', body: 'A stronger hero section that leads people into a proper flow, with social proof and product storytelling.' },
              { title: 'A clearer path to purchase', body: 'Calls to action that guide rather than push, and sections that each earn their place.' },
              { title: 'A consistent brand', body: 'Tone and visual consistency, considered against what the customers care about.' },
              { title: 'Built on what already worked', body: 'The designs were implemented directly into the existing Wix site.' },
            ]}
          />
          {/* Figures as previously published. Kept modest while their
              measurement is confirmed. */}
          <div className="border-t border-bone/20 pt-6">
            <h3 className="text-label font-semibold text-bone">Reported after the redesign</h3>
            <dl className="mt-3 flex flex-wrap gap-x-12 gap-y-4">
              {[
                { value: '+75%', label: 'Conversion rate' },
                { value: '-21%', label: 'Bounce rate' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-support text-bone/85">{s.label}</dt>
                  <dd className="text-card-title font-semibold tabular-nums text-bone">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </>
      }
    >
      <CaseSection id="challenge" heading="The business challenge">
        <div className={caseSplitClass}>
          <Statement>A strong product with proven demand, on a website that was not yet showing it.</Statement>
          <Prose>
            <p>
              This client had built a strong foundation on Etsy, with genuine sales history and a loyal customer base, but
              their independent website wasn&rsquo;t reflecting that success. The brand felt disconnected, and the site
              wasn&rsquo;t communicating the quality their products and reviews had already proven.
            </p>
          </Prose>
        </div>
        {before && <Figure media={before} framed caption="The website before the redesign." />}
      </CaseSection>

      <CaseSection id="requirements" heading="Understanding the requirements" surface="tint">
        <div className={caseSplitClass}>
          <div>
            <SubHeading>The audit</SubHeading>
            <Prose className="mt-3">
              <p>
                The audit came down to two things: a lack of trust signals, and a brand that didn&rsquo;t feel consistent from
                page to page. There were gaps across the buying journey, and a tone of voice that wasn&rsquo;t quite landing
                with their actual customers.
              </p>
              <p>
                It reviewed the landing page, brand clarity and gaps in the marketing funnel: first impression, positioning and
                messaging, trust and credibility, and friction on the path to purchase.
              </p>
            </Prose>
          </div>
          <RuledList
            items={[
              { title: 'What already worked', body: 'Good product photography, a strong logo, blog content, a brand story on the About page, detailed product pages and a thorough FAQ. Checkout was fast and could be reached in about three clicks.' },
              { title: 'Trust was not being shown', body: 'No visible reviews or testimonials on the homepage, no visible proof of the Etsy sales and five star reviews, and no strong reassurance messages.' },
              { title: 'The page did not guide people', body: 'Weak visual hierarchy and a large amount of text, so the main call to action did not stand out.' },
              { title: 'The brand and message', body: 'The identity was not carried through the website, and the messaging was mostly functional.' },
              { title: 'No way to keep in touch', body: 'The store was not capturing email addresses to build its own customer list.' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <SubHeading>Prioritising the improvements</SubHeading>
          <Prose>
            <p>The audit ordered its recommendations by how much time each would need.</p>
          </Prose>
          <Columns
            items={[
              { title: 'With one hour', body: bullets(['Show ratings and customer quotes from Etsy on the homepage', 'Add an email sign-up with an offer on the first order', 'Lead the headline with the benefit to the customer']) },
              { title: 'With one day', body: bullets(['Lead visitors from introduction to products, trust and purchase', 'Add a trust section covering the key product benefits', 'Make the hero’s value clear immediately', 'Add reviews throughout and make the branding consistent']) },
              { title: 'With one week', body: bullets(['Refine positioning around practicality and lifestyle', 'Develop the brand story for garden owning homeowners', 'Gather customer photography and improve lifestyle imagery', 'Plan email marketing for the addresses captured']) },
            ]}
          />
        </div>

        <Panel>
          <SubHeading>Supporting documents</SubHeading>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {DOCUMENTS.map((doc) => (
              <li key={doc.href}>
                <a href={doc.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-support font-semibold text-ink underline decoration-terracotta decoration-2 underline-offset-[6px] hover:text-terracotta">
                  {doc.label}
                </a>
              </li>
            ))}
          </ul>
        </Panel>
      </CaseSection>

      <CaseSection id="solution" heading="Developing the solution">
        <Split
          title="Designed around the barriers"
          aside={
            <RuledList
              items={[
                { title: 'Proof early', body: 'Customer ratings and real quotes near the top, to answer the missing trust signals.' },
                { title: 'Product first', body: 'Strong product imagery, with the experience of hosting leading and practical benefits supporting it.' },
                { title: 'A clear route', body: 'A visible main call to action, repeated further down the page.' },
                { title: 'Reassurance', body: 'Simple messages about delivery, returns and secure checkout to reduce the sense of risk.' },
              ]}
            />
          }
        >
          <p>
            I rebuilt the site around building credibility from the first impression. A stronger hero section leads people into
            a proper flow, with calls to action that guide rather than push. Every section earned its place: social proof,
            product storytelling, tone, and visual consistency, all considered against what their actual customers care about.
          </p>
          <p className="text-support">The design rationale sets out the reasoning for each part of the proposed landing page.</p>
        </Split>
        {after && <Figure media={after} framed caption="The redesign." />}
      </CaseSection>

      <CaseSection id="implementation" heading="Implementation" surface="tint">
        <Prose className="!max-w-2xl">
          <p>
            I implemented the new designs directly into their existing Wix site, so everything that was already working stayed
            in place, while the site as a whole got noticeably better at turning visitors into customers.
          </p>
        </Prose>
      </CaseSection>
    </CaseStudyLayout>
  )
}
