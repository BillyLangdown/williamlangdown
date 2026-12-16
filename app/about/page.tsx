import Image from 'next/image'
import Link from 'next/link'
import { Lightbulb, MapPin, MessagesSquare, Route, Scale, SearchCheck, Wrench } from 'lucide-react'
import Nav from '@/components/Nav'
import ScreenSnap from '@/components/home/ScreenSnap'
import Footer from '@/components/Footer'
import BookingCta from '@/components/booking/BookingCta'
import ReviewSection from '@/components/ReviewSection'
import SecondaryWork from '@/components/SecondaryWork'
import JsonLd from '@/components/JsonLd'
import ClosingCta from '@/components/system/ClosingCta'
import FeatureGrid from '@/components/system/FeatureGrid'
import SectionHeading from '@/components/system/SectionHeading'
import TextLink from '@/components/system/TextLink'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { accentButtonClass, heroGutterClass } from '@/components/system/styles'
import HeroLinks from '@/components/system/HeroLinks'
import { breadcrumbSchema, graph, personRef } from '@/lib/schema'
import type { Metadata } from 'next'
import { OG_IMAGE } from '@/lib/site'

const title = 'Independent Technology Consultant in Somerset | William Langdown'
const description =
  'Meet William Langdown, an independent technology consultant based in Somerset, helping businesses across the UK improve their processes, software and systems.'
const url = 'https://williamlangdown.com/about'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [OG_IMAGE], siteName: 'William Langdown', locale: 'en_GB', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

const sectionClass = `bg-bone py-[38px] md:py-[52px] ${heroGutterClass}`

const approach = [
  {
    Icon: SearchCheck,
    name: 'Understanding the problem',
    body: 'Taking time to understand how your business operates and where difficulties arise.',
  },
  {
    Icon: Lightbulb,
    name: 'Independent recommendations',
    body: 'Considering existing software, alternative tools and custom solutions based on what is appropriate for your business.',
  },
  {
    Icon: Wrench,
    name: 'Practical help',
    body: 'Setting up, fixing and introducing improvements that are useful and suited to the people using them.',
  },
]

const workingWithMe = [
  { Icon: MessagesSquare, name: 'Direct communication', body: 'Clients work directly with me throughout the engagement.' },
  {
    Icon: Scale,
    name: 'Independent advice',
    body: 'Recommendations are based on business requirements rather than promoting a particular software provider.',
  },
  { Icon: Route, name: 'Start small', body: 'Begin with a couple of hours and carry on only if it’s useful.' },
  {
    Icon: MapPin,
    name: 'Based in Somerset, working across the UK',
    body: 'Available to work with businesses locally and remotely.',
  },
]

// Only what the site already states as fact. Add to this with verified detail.
const background = [
  {
    name: 'Design and understanding customer needs',
    body: 'I hold a BA (Hons) in Advertising & Branding. Design is part of how I think about the people who will use something and whether it is clear to them.',
  },
  {
    name: 'Software development and implementation',
    body: 'After studying advertising and branding, I spent my career building software and websites. I can design something and build it myself, with no hand-off between a designer and a developer.',
  },
  {
    name: 'Understanding operational problems',
    body: 'In my consultancy work I look at the problem before the solution: where time is being lost, which systems are involved and what the people using them need.',
  },
]

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]), {
          '@type': 'AboutPage',
          url,
          name: title,
          mainEntity: { ...personRef, jobTitle: 'Independent Technology Consultant' },
        })}
      />
      <div className="snap-top"><Nav framedHero /></div>
      <main className="bg-bone">
        {/* Nothing above the fold waits for script: no reveal animation here.
            The same frame as the service heroes: the brand paper background,
            with the photograph as a small print laid over it. */}
        <div className="screen screen-first screen-first-short">
        <section data-nav-theme="light" aria-labelledby="about-heading" className={`bg-bone ${heroGutterClass}`}>
          <div data-nav-theme="dark" className="relative flex min-h-[calc(100svh-32px)] flex-col overflow-hidden bg-navy-deep md:grid md:min-h-[560px] md:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:h-[max(560px,calc(100svh-var(--hero-header,88px)-4.5rem))] lg:min-h-0">
            {/* On phones the background sits behind the photograph and fades
                into navy, so the text is never over the paper shapes. */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[400px] md:inset-0 md:h-auto">
              <Image
                src="/images/about-background.jpg"
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 100vw, 820px"
                className="object-cover object-right"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep to-transparent to-50% md:hidden" />
            </div>
            <div className="relative flex justify-center px-6 pb-4 pt-20 md:order-2 md:items-center md:py-10">
              <div className="w-[64%] max-w-[260px] rounded-surface bg-bone p-2 md:w-[74%] md:max-w-[360px]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-control">
                  <Image
                    src="/images/william-lane.jpg"
                    alt="William Langdown on a country lane"
                    fill
                    priority
                    fetchPriority="high"
                    quality={75}
                    sizes="(min-width: 768px) 360px, 260px"
                    className="object-cover object-[50%_30%]"
                  />
                </div>
              </div>
            </div>
            <div className="relative flex flex-col justify-center px-6 py-6 md:order-1 md:px-10 lg:px-16">
              <div className="mx-auto w-full max-w-xl">
                <h1 id="about-heading" className="text-balance font-display text-section text-bone md:text-page">
                  I&rsquo;m William, an independent technology consultant in Somerset
                </h1>
                <p className="mt-4 text-lead text-bone">
                  I help businesses understand where technology could improve the way they operate, from reducing
                  repetitive administration to improving existing software and developing new systems.
                </p>
                <HeroLinks location="about_hero" href="/services" label="Explore services" className="mt-6 md:hidden" />
                <div className="mt-6 flex flex-wrap items-center gap-8 max-md:hidden">
                  <BookingCta location="about_hero" className={`${accentButtonClass} hover:!bg-bone hover:!text-navy focus-visible:!outline-bone`} />
                  <TextLink href="/services" className="text-bone">
                    Explore services
                  </TextLink>
                </div>
              </div>
            </div>
          </div>
        </section>
        </div>

        <div className="screen">
        <section data-nav-theme="light" aria-labelledby="approach-heading" className={sectionClass}>
          <div className={homeSectionWidthClass}>
            <SectionHeading
              id="approach-heading"
              title="Understanding your business comes first"
              intro="I start with the business problem, your existing processes, the people involved and what you need, before recommending any technology."
            />
            <div className="mt-8">
              <FeatureGrid columns={3} items={approach} />
            </div>
          </div>
        </section>
        </div>

        <div className="screen">
        <section data-nav-theme="light" aria-labelledby="background-heading" className={sectionClass}>
          <div className={`${homeSectionWidthClass} grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-16`}>
            <SectionHeading
              id="background-heading"
              title="My background"
              intro="My background spans design and software development, giving me a practical understanding of both technology and the people who use it."
            />
            <div className="max-w-2xl space-y-6">
              {background.map((b) => (
                <div key={b.name}>
                  <h3 className="text-label font-semibold text-ink">{b.name}</h3>
                  <p className="mt-2 text-body text-secondary">{b.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        </div>

        <div className="screen">
        <section data-nav-theme="light" aria-labelledby="working-heading" className={sectionClass}>
          <div className={homeSectionWidthClass}>
            <SectionHeading id="working-heading" title="Working with me" />
            <div className="mt-8">
              <FeatureGrid columns={2} items={workingWithMe} />
            </div>
          </div>
        </section>
        </div>

        <div className="screen">
          <div className="flex flex-1 flex-col justify-center">
        <section data-nav-theme="light" aria-labelledby="work-heading" className={`bg-bone pt-[38px] md:pt-[52px] ${heroGutterClass}`}>
          <div className={homeSectionWidthClass}>
            <SectionHeading
              id="work-heading"
              title="Client feedback and previous work"
              intro="These are website, brand and digital design projects. They are not business automation consultancy."
              action={<TextLink href="/case-studies">All case studies</TextLink>}
            />
            <p className="mt-4 max-w-2xl text-body text-secondary">
              They include a new identity and website for{' '}
              <Link href="/case-studies/planning-enforcement-advisory" className="text-ink underline underline-offset-4 hover:text-terracotta">
                The Planning Enforcement Advisory
              </Link>
              .
            </p>
          </div>
        </section>
            {/* The homepage's testimonial. */}
            <ReviewSection />
          </div>
        </div>
        {/* The homepage's work grid. */}
        <div className="screen">
          <SecondaryWork label="Website and design projects" word={null} containerClass={`${homeSectionWidthClass} px-4 py-[38px] md:px-6 md:py-[52px] lg:px-0`} />
        </div>

      </main>
      {/* The closing call to action and the footer share the last screen. */}
      <div className="screen screen-plain">
        <ClosingCta heading="Let's discuss your business" bookingLocation="about_closing">
          When there are a lot of technology decisions to make, it helps to have someone to talk them through with. A
          short conversation lets you get to know me before deciding anything.
        </ClosingCta>
        <Footer system />
      </div>
      <ScreenSnap />
    </>
  )
}
