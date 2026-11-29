import CaseStudyLayout, { Delivered } from '@/components/case-study/CaseStudyLayout'
import { CaseSection, Columns, Figure, Gallery, HalfFigure, Panel, Prose, RuledList, Split, Statement, SubHeading, caseSplitClass } from '@/components/case-study/blocks'
import PeaLogoVideo from '@/components/PeaLogoVideo'
import { readableBodyClass } from '@/components/system/styles'
import type { Metadata } from 'next'

const url = 'https://williamlangdown.com/case-studies/planning-enforcement-advisory'
const title = 'Planning Enforcement Advisory Case Study | William Langdown'
const description =
  'How a new planning enforcement consultancy got a credible online presence and a straightforward way to book and pay for a consultation.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: 'William Langdown', locale: 'en_GB', type: 'article', images: [{ url: '/images/pea-situation-mockups.png', width: 1536, height: 1024 }] },
  twitter: { card: 'summary_large_image', title, description },
}

const LIVE_URL = 'https://enforcementadvisory.co.uk'

// Links to the individual sources are still to be added.
const SOURCES = [
  'Solicitors Regulation Authority, Better information in the legal services market',
  'Solicitors Regulation Authority, consumer research on legal services',
  'GOV.UK, Enforcement and post permission matters',
]

const Cite = ({ n }: { n: number }) => <sup className="ml-0.5 text-[0.62em] font-semibold text-secondary">{n}</sup>

export default function PlanningEnforcementAdvisoryCaseStudy() {
  return (
    <CaseStudyLayout
      slug="planning-enforcement-advisory"
      client="The Planning Enforcement Advisory"
      subtitle="Building customer trust and simplifying the consultation booking process."
      description="A new specialist planning enforcement consultancy needed a brand, positioning and digital experience that could turn genuine expertise into something people could quickly understand and trust, without an existing reputation to lean on."
      hero={
        <PeaLogoVideo
          src="/videos/pea-lockup.mp4"
          poster="/images/pea-logo-poster-1200.webp"
          width={2400}
          height={1500}
          alt="The Planning Enforcement Advisory, animated identity mark"
        />
      }
      overview={{
        client: 'A new specialist planning enforcement consultancy.',
        objectives: [
          'Establish trust with prospective clients.',
          'Make it straightforward to book and pay for a consultation.',
        ],
        scope: 'Positioning, brand identity, website structure, design and development, and online booking.',
        services: ['Strategy', 'Brand identity', 'UX/UI', 'Development'],
        year: '2026',
        liveSite: { href: LIVE_URL, label: 'Visit enforcementadvisory.co.uk' },
      }}
      related={[
        { href: '/services/web-digital', label: 'website design and development' },
        { href: '/services/software-integrations', label: 'software integrations' },
      ]}
      outcome={
        <>
          <Delivered
            items={[
              { title: 'A credible presence from day one', body: 'A new identity and a website that leads with genuine former council-side experience and answers questions before asking anyone to enquire.' },
              { title: 'Routes that start from the visitor’s situation', body: 'Mobile first, situation-led navigation with notice-specific service pages, plain-English explanations, clear deadline guidance and numbered next steps.' },
              { title: 'Booking and payment in one place', body: 'Prospective clients can see available times for the paid one-hour consultation, book one and pay as part of the booking.' },
              { title: 'Direct routes to a person', body: 'A free 15-minute initial consultation by phone or contact form for people who are not ready to book.' },
            ]}
          />
          <div className="grid grid-cols-1 gap-8 border-t border-bone/20 pt-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="font-display text-title text-bone">Launch is the start of the next stage.</h3>
              <p className="mt-3 max-w-xl text-body text-bone/85">
                The business is new, so there are no invented success metrics here. The platform was built to evolve through
                real search behaviour, enquiry data, Search Console performance and genuine case studies as the consultancy
                grows.
              </p>
            </div>
            <div>
              <ul>
                {['Search-led resource expansion', 'Illustrative scenarios replaced by genuine client cases', 'Conversion refinement from real behaviour'].map((item) => (
                  <li key={item} className="border-t border-bone/20 py-3 text-body text-bone first:border-t-0 first:pt-0">
                    {item}
                  </li>
                ))}
              </ul>
              <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-support font-semibold text-bone underline decoration-terracotta-light decoration-2 underline-offset-[6px]">
                Live now at enforcementadvisory.co.uk
              </a>
            </div>
          </div>
        </>
      }
    >
      <CaseSection id="challenge" heading="The business challenge">
        <div className={caseSplitClass}>
          <div>
            <SubHeading>The brief</SubHeading>
            <Statement className="mt-3">A new business with real expertise, but no established reputation to lean on.</Statement>
            <Prose className="mt-4">
              <p>
                There were two things to achieve. The business needed a credible professional presence that communicated its
                expertise, so prospective clients could feel confident engaging it. It also needed a straightforward way for
                them to move from discovering its services to arranging and paying for a consultation.
              </p>
            </Prose>
          </div>
          <div>
            <RuledList
              items={[
                { title: 'New business', body: 'No existing brand recognition, reviews or reputation.' },
                { title: 'Strong expertise', body: 'The founder had worked council side, investigating the same kinds of planning enforcement cases the consultancy would now advise on.' },
                { title: 'Broad audience', body: 'Homeowners, landowners and businesses, many with little prior understanding of planning enforcement.' },
                { title: 'Brand problem', body: 'An earlier A.P.E. direction introduced an animal association that risked making a serious advisory service feel gimmicky or aggressive.' },
              ]}
            />
            <Statement className="mt-6">Trust had to come from the founder&rsquo;s expertise, useful information and a professional identity.</Statement>
          </div>
        </div>
      </CaseSection>

      <CaseSection id="requirements" heading="Understanding the requirements" surface="tint">
        <div className={caseSplitClass}>
          <div>
            <SubHeading>Research</SubHeading>
            <Prose className="mt-3">
              <p>I looked at the market, what people were searching for, and what information they needed before choosing professional help.</p>
            </Prose>
          </div>
          <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {[
              'Planning enforcement competitors',
              'Wider planning consultancies',
              'Government planning guidance',
              'Search intent around notices and breaches',
              'Consumer research from legal services',
              'How complex public information is explained',
            ].map((item) => (
              <li key={item} className="border-t border-ink/15 py-3 text-body text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Columns
            items={[
              {
                title: 'People want information before making contact.',
                body: (
                  <>
                    <p>
                      85% of consumers in the SRA&rsquo;s research on legal services wanted more information before choosing a
                      provider.
                      <Cite n={1} />
                    </p>
                    <p className="font-semibold text-ink">So I made the site useful before asking anyone to enquire.</p>
                  </>
                ),
              },
              {
                title: 'Professional processes are not always easy to understand.',
                body: (
                  <>
                    <p>
                      SRA research found that legal and professional processes are not always clearly explained to the people
                      using them.
                      <Cite n={2} />
                    </p>
                    <p className="font-semibold text-ink">So the site uses plain English and makes the next step clear.</p>
                  </>
                ),
              },
              {
                title: 'Some deadlines are genuinely urgent.',
                body: (
                  <>
                    <p>
                      GOV.UK guidance sets a statutory 21-day window for responding to a Planning Contravention Notice.
                      <Cite n={3} />
                    </p>
                    <p className="font-semibold text-ink">So deadlines are shown clearly instead of manufacturing urgency through marketing.</p>
                  </>
                ),
              },
            ]}
          />
          <details className="group mt-8">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-support font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
              Sources
              <span aria-hidden="true" className="text-card-title transition-transform group-open:rotate-45">+</span>
            </summary>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-support text-secondary">
              {SOURCES.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ol>
          </details>
        </div>

        <Panel>
          <Statement>People did not need to understand planning enforcement. They needed to recognise their situation and know what to do next.</Statement>
          <p className="mt-4 text-support text-secondary">
            Recognition <span aria-hidden="true">→</span> Understanding <span aria-hidden="true">→</span> Action
          </p>
          <div className="mt-8 border-t border-ink/15 pt-6">
            <p className={readableBodyClass}>Because whoever landed on the site needed to answer three questions quickly:</p>
            <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {['Do you understand my situation?', 'Can I trust you?', 'What should I do next?'].map((q) => (
                <li key={q} className="border-t-2 border-terracotta pt-3 text-panel-title font-semibold text-ink">
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </CaseSection>

      <CaseSection id="solution" heading="Developing the solution">
        <div className={caseSplitClass}>
          <div>
            <Statement>Specialist planning enforcement advice built around genuine former council-side experience.</Statement>
            <Prose className="mt-4">
              <p>That expertise needed to make sense to someone who might know almost nothing about planning enforcement. So the direction came down to a few concrete decisions:</p>
            </Prose>
          </div>
          <RuledList
            items={[
              'Position the business as a specialist, not a generalist agency',
              'Lead with genuine former council-side experience',
              'Organise the site around situations people recognise, not service names',
              'Use plain English throughout',
              'Surface real deadlines clearly',
              'Make contacting a real person straightforward',
              'Build a distinctive identity without making the subject feel playful',
              'Avoid looking indistinguishable from a traditional law firm',
            ]}
          />
        </div>

        <div className="space-y-6">
          <div>
            <SubHeading>Structure</SubHeading>
            <Prose className="mt-3">
              <p>
                I mapped the navigation and key journeys before styling anything. The research showed people would often
                recognise their situation before they knew which professional service they needed, so the navigation had to
                solve that problem first.
              </p>
            </Prose>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-center">
            <Figure
              media={{ src: '/images/pea-sitemap.png', alt: 'The Planning Enforcement Advisory navigation and sitemap planning', width: 5231, height: 1531 }}
              sizes="(min-width: 1024px) 720px, calc(100vw - 32px)"
              className="bg-bone-deep p-4 lg:p-6"
            />
            <Figure
              media={{ src: '/images/pea-wireframes.png', alt: 'Early low-fidelity Planning Enforcement Advisory wireframes', width: 744, height: 681 }}
              sizes="(min-width: 1024px) 520px, calc(100vw - 32px)"
              framed
            />
          </div>
        </div>

        <div className="space-y-8">
          <Split
            title="Three directions"
            aside={
              <HalfFigure
                media={{ src: '/images/pea-visual-research.png', alt: 'Reference research into professional, legal and editorial identities, and early wordmark tests', width: 713, height: 694 }}
                className="mx-auto max-w-md"
              />
            }
          >
            <p>
              For influences I looked at professional services, legal brands, planning consultancies, editorial design,
              government and civic communication, and geometric identity systems. The goal was not to copy any of them, but to
              see how they balanced credibility, clarity, distinctiveness and accessibility.
            </p>
            <p>From there I explored three substantially different directions, each testing a different balance between traditional professional authority and a more distinctive, approachable identity.</p>
            <p>Rather than show three logos, I built each direction into a full landing page. This let the client judge typography, colour, hierarchy and tone in context, not in isolation.</p>
          </Split>
          <Gallery
            items={[
              { media: { src: '/images/pea-concept-a.png', alt: 'Concept A: bold lime-forward direction', width: 812, height: 1458 }, caption: 'Direction one: a brighter, more distinctive lime-led identity.' },
              { media: { src: '/images/pea-concept-b.png', alt: 'Concept B: calmer navy-led direction', width: 816, height: 1456 }, caption: 'Direction two: a calmer, more structured professional direction.' },
              { media: { src: '/images/pea-concept-c.png', alt: 'Concept C: more traditional institutional direction', width: 810, height: 1454 }, caption: 'Direction three: a more traditional institutional direction. Credible, but too distant for the service.' },
            ]}
          />
          <div>
            <Statement>The client chose direction two.</Statement>
            <Prose className="mt-3">
              <p>I asked what specifically was working for him rather than treating the whole concept as finished. His feedback became the starting point for the next round of refinement.</p>
            </Prose>
          </div>
        </div>

        <div className="space-y-8">
          <Split
            title="Refinement"
            reverse
            aside={
              <HalfFigure
                media={{ src: '/images/pea-communication-research.png', alt: 'Research into how GOV.UK and Citizens Advice communicate complex information clearly', width: 628, height: 563 }}
                className="mx-auto max-w-md"
              />
            }
          >
            <p>The chosen direction needed to feel professional and distinctive, but planning enforcement pages carry a lot of unfamiliar information. It would have been easy to make the design look impressive and harder to actually use.</p>
            <p>So as the direction developed, I looked more closely at GOV.UK and Citizens Advice. Not for their visual style, but for how they make complicated information easier to navigate. The challenge became keeping enough detail to be genuinely useful without the site feeling dense or bureaucratic.</p>
          </Split>
          <Prose>
            <p>In practice that meant a clearer hierarchy, more direct headings, shorter explanations and a more obvious next step on every page, with colour used more sparingly around serious guidance rather than decoratively.</p>
          </Prose>
          <Gallery
            framed
            items={[
              { media: { src: '/images/pea-concept-b-dev1.png', alt: 'Selected identity direction, early refinement', width: 818, height: 1462 } },
              { media: { src: '/images/pea-concept-b-dev2.png', alt: 'Selected identity direction, further refinement', width: 812, height: 1458 } },
              { media: { src: '/images/pea-concept-b-dev3.png', alt: 'Selected identity direction close to final form', width: 822, height: 1462 } },
            ]}
          />
          <Split
            aside={
              <HalfFigure
                media={{ src: '/images/pea-identity-development.png', alt: 'Working Figma board showing development of the Planning Enforcement Advisory mark', width: 686, height: 539 }}
                className="mx-auto max-w-md"
              />
            }
          >
            <p>Alongside the interface, I tightened the mark through tests of proportion, negative space, colour and construction.</p>
            <p>The finished system pairs bold typography with a restrained cream and charcoal foundation. Lime carries visibility, while blue and yellow act as supporting signals. The geometric mark stays precise and memorable without relying on obvious planning or legal imagery.</p>
          </Split>
        </div>
      </CaseSection>

      <CaseSection id="implementation" heading="Implementation" intro="This is what those decisions became." surface="tint">
        <Prose className="!max-w-2xl">
          <p>
            A mobile-first site with situation-led navigation, notice-specific service pages, plain-English explanations,
            clear deadline guidance, numbered next steps and a direct route to get in touch. The founder&rsquo;s council-side
            background is referenced throughout rather than tucked away on an About page.
          </p>
          <p>
            People said they wanted useful information before choosing help, so service pages answer the immediate question
            before pushing anyone towards contact. Professional processes are not always clearly explained, so complex
            processes are broken into plain English with numbered next steps.
          </p>
        </Prose>

        <Split
          title="Most people do not know which service they need."
          aside={<RuledList items={['Received a council notice', 'Work already carried out', 'Planning some work', 'Report a planning breach', 'I’m not sure what I need']} />}
        >
          <p>People often recognise their situation before they know which service they need, so the site&rsquo;s main routes start with a situation, not a service name.</p>
        </Split>

        <Figure media={{ src: '/images/pea-situation-mockups.png', alt: 'The Planning Enforcement Advisory on device: the notice explainer, situation router, PCN steps and site navigation', width: 1536, height: 1024 }} />

        <Panel>
          <div className={caseSplitClass}>
            <div>
              <SubHeading>Bringing booking and payment together</SubHeading>
              <Prose className="mt-3">
                <p>
                  The booking page sets out two consultation options: a free 15-minute initial consultation, arranged by phone
                  or through the contact form, and a paid one-hour video consultation.
                </p>
                <p>
                  For the paid consultation, Cal.com is embedded directly in the page. A prospective client can see which
                  times are available, choose one and pay as part of the same booking.
                </p>
                <p>
                  Understanding the service, choosing a time and paying are one journey, so there is less need to arrange the
                  appointment or the payment through separate messages. I have not measured how much administration this
                  saves.
                </p>
              </Prose>
            </div>
            <RuledList
              items={[
                { title: 'Understand the options', body: 'What each consultation is, how long it lasts and what it costs.' },
                { title: 'See availability', body: 'Open times for the one-hour consultation are shown in the page.' },
                { title: 'Book a time', body: 'The client picks a slot and adds their details.' },
                { title: 'Pay to book', body: 'Payment is completed as part of the booking.' },
              ]}
            />
          </div>
        </Panel>

        <Split title="Urgency without alarm" aside={null}>
          <p>
            Planning enforcement can involve genuine statutory deadlines, so the interface surfaces them directly instead of
            manufacturing urgency through conversion copy. The same 21-day PCN window from the research
            <Cite n={3} /> becomes practical guidance rather than a countdown timer.
          </p>
        </Split>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
          <HalfFigure media={{ src: '/images/pea-her0-mockup-2.png', alt: 'The Planning Enforcement Advisory homepage, finished on device', width: 1024, height: 1536 }} />
          <div className="space-y-8">
            <div>
              <SubHeading>Designed from the smallest screen up</SubHeading>
              <Prose className="mt-3">
                <p>The core journeys were designed mobile first, with clear touch targets, readable guidance and direct routes to human contact. Desktop expands the system rather than defining it.</p>
              </Prose>
            </div>
            <HalfFigure media={{ src: '/images/pea-what-is-pnc-mockup.png', alt: 'The Planning Enforcement Advisory notice explainer: what is a Planning Contravention Notice, on device', width: 1023, height: 970 }} framed />
          </div>
        </div>

        <p className="max-w-2xl text-support text-secondary">
          Built with Next.js and Sanity and served through Cloudflare, with Cal.com for bookings, Resend for email and
          reCAPTCHA for form protection. Google Analytics and Search Console configured ahead of launch.
        </p>
      </CaseSection>
    </CaseStudyLayout>
  )
}
