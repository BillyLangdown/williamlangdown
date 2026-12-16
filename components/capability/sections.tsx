import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ServiceSection, { Frame, Heading, Paragraphs, splitClass } from '@/components/commercial/sections'
import CapabilityRows from '@/components/system/CapabilityRows'
import CheckList from '@/components/system/CheckList'
import SectionHeading from '@/components/system/SectionHeading'
import TextLink from '@/components/system/TextLink'
import SecondaryWork from '@/components/SecondaryWork'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass, readableBodyClass } from '@/components/system/styles'
import type { CapabilitySection } from '@/lib/capability/types'

type Of<T extends CapabilitySection['type']> = Extract<CapabilitySection, { type: T }>

const bandClass = `py-12 md:py-16 ${heroGutterClass}`
const listClass = '[&>li]:!text-body [&>li+li]:mt-3'

/** The existing situation on a light surface, the improved one on navy. */
function Comparison({ section }: { section: Of<'comparison'> }) {
  return (
    <Frame section={section} className={`bg-bone-deep ${bandClass}`}>
      <Heading section={section} centered />
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-surface border border-navy/[0.09] bg-paper p-6 lg:p-8">
          <h3 className="mb-4 text-panel-title font-semibold text-ink">{section.before.heading}</h3>
          <ul>
            {section.before.items.map((item) => (
              <li key={item} className={`flex gap-3 [&+li]:mt-3 ${readableBodyClass}`}>
                <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-ink/50" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div data-nav-theme="dark" className="rounded-surface bg-navy p-6 lg:p-8">
          <h3 className="mb-4 text-panel-title font-semibold text-bone">{section.after.heading}</h3>
          <CheckList items={section.after.items} onNavy className={listClass} />
        </div>
      </div>
      <p className="mt-4 text-center text-support text-secondary">{section.note}</p>
    </Frame>
  )
}

function List({ section }: { section: Of<'list'> }) {
  return (
    <Frame section={section} className={`bg-bone ${bandClass}`}>
      <div className={splitClass}>
        <div>
          <Heading section={section} />
          {section.note && <p className={`mt-4 max-w-md ${readableBodyClass}`}>{section.note}</p>}
        </div>
        <CapabilityRows items={section.items} readable />
      </div>
    </Frame>
  )
}

/** Text only: no logos, and nothing implying a partnership. */
function Technology({ section }: { section: Of<'technology'> }) {
  return (
    <section data-nav-theme="dark" aria-labelledby={`${section.id}-heading`} className={`bg-navy ${bandClass}`}>
      <div className={homeSectionWidthClass}>
        <h2 id={`${section.id}-heading`} className="text-balance font-display text-section text-bone">
          {section.heading}
        </h2>
        {section.intro && <p className="mt-3 max-w-2xl text-lead text-bone/85">{section.intro}</p>}
        <ul className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {section.groups.map((group) => (
            <li key={group.name} className="border-t border-bone/20 pt-6">
              <h3 className="text-panel-title font-semibold text-bone">{group.name}</h3>
              <p className="mt-2 text-body text-bone/85">{group.body}</p>
              {group.items && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-control border border-bone/25 px-3 py-1 text-support text-bone">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-support text-bone/75">{section.note}</p>
      </div>
    </section>
  )
}

function Principles({ section }: { section: Of<'principles'> }) {
  return (
    <Frame section={section} className={`bg-bone ${bandClass}`}>
      <div className={splitClass}>
        <Heading section={section} />
        <ul className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
          {section.items.map((item) => (
            <li key={item.name} className="border-t-2 border-ink/15 pt-4">
              <h3 className="text-panel-title font-semibold text-ink">{item.name}</h3>
              <p className={`mt-2 ${readableBodyClass}`}>{item.body}</p>
              {item.link && (
                <TextLink href={item.link.href} className="mt-2 text-ink">
                  {item.link.label}
                </TextLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}

function Pairs({ section }: { section: Of<'pairs'> }) {
  return (
    <Frame section={section} className={`bg-bone ${bandClass}`}>
      <Heading section={section} centered />
      <ul className="mt-8 grid grid-cols-1 gap-x-12 rounded-surface border border-navy/[0.09] bg-paper px-6 py-3 md:grid-cols-2 lg:px-8">
        {section.pairs.map(([from, to]) => (
          <li key={from} className="flex items-center gap-3 border-t border-ink/10 py-4 text-body font-semibold text-ink first:border-t-0 md:[&:nth-child(2)]:border-t-0">
            <span className="flex-1">{from}</span>
            <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-terracotta" />
            <span className="sr-only">to</span>
            <span className="flex-1">{to}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function Experience({ section }: { section: Of<'experience'> }) {
  const { image, stats } = section
  return (
    <Frame section={section} className={`bg-bone-deep ${bandClass}`}>
      <div className={image ? 'grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-16' : 'mx-auto max-w-2xl text-center'}>
        {image && (
          <Image
            // These photographs are dark, so the mobile menu button turns bone over them.
            data-nav-theme="dark"
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1344px) 600px, (min-width: 1024px) 46vw, calc(100vw - 32px)"
            className="h-auto w-full"
          />
        )}
        <div>
          <Heading section={section} centered={!image} />
          <Paragraphs text={section.paragraphs} className={image ? 'mt-4' : 'mx-auto mt-6 max-w-xl text-left lg:text-lead'} />
          {stats && (
            <dl className="mt-6 flex gap-8">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-support text-secondary">{s.label}</dt>
                  <dd className="text-card-title font-semibold tabular-nums text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <TextLink href={section.link.href} className="mt-4 text-ink">
            {section.link.label}
          </TextLink>
        </div>
      </div>
    </Frame>
  )
}

/** Published projects, using the homepage's grid and its own labels. */
function Work({ section }: { section: Of<'work'> }) {
  return (
    <div className="bg-bone-deep">
      <section data-nav-theme="light" aria-labelledby={`${section.id}-heading`} className={`pt-12 md:pt-16 ${heroGutterClass}`}>
        <div className={homeSectionWidthClass}>
          <SectionHeading
            id={`${section.id}-heading`}
            title={section.heading}
            intro={section.intro}
            action={<TextLink href={section.link.href}>{section.link.label}</TextLink>}
          />
          <p className={`mt-4 max-w-2xl ${readableBodyClass}`}>
            {section.also.before}{' '}
            <Link href={section.also.link.href} className="text-ink underline underline-offset-4 hover:text-terracotta">
              {section.also.link.label}
            </Link>
            .
          </p>
        </div>
      </section>
      {/* !bg and !border: the grid sits on this section's band. */}
      <div className="[&>section]:!border-0 [&>section]:!bg-transparent">
        <SecondaryWork label="Website and design projects" word={null} containerClass={`${homeSectionWidthClass} px-4 py-12 md:px-6 md:py-16 lg:px-0`} />
      </div>
    </div>
  )
}

export default function CapabilityPageSection({ section }: { section: CapabilitySection }) {
  switch (section.type) {
    case 'comparison':
      return <Comparison section={section} />
    case 'list':
      return <List section={section} />
    case 'technology':
      return <Technology section={section} />
    case 'principles':
      return <Principles section={section} />
    case 'pairs':
      return <Pairs section={section} />
    case 'experience':
      return <Experience section={section} />
    case 'work':
      return <Work section={section} />
    default:
      return <ServiceSection section={section} />
  }
}
