import CapabilityRows from '@/components/system/CapabilityRows'
import CheckList from '@/components/system/CheckList'
import FeatureHeading from '@/components/system/FeatureHeading'
import SectionHeading from '@/components/system/SectionHeading'
import TextLink from '@/components/system/TextLink'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass, innerSectionClass, readableBodyClass } from '@/components/system/styles'
import type { Section } from '@/lib/commercial/types'

/* One composition per section type, so neighbouring sections read differently:
   cards, a tinted band, open columns, split layouts and contained panels. */

type Base = { id: string; heading: string; intro?: string }

type Of<T extends Section['type']> = Extract<Section, { type: T }>

export const splitClass = 'grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-16'

export const Heading = ({ section, centered }: { section: Base; centered?: boolean }) => (
  <SectionHeading id={`${section.id}-heading`} title={section.heading} intro={section.intro} centered={centered} />
)

export function Frame({ section, className = innerSectionClass, children }: { section: Base; className?: string; children: React.ReactNode }) {
  return (
    <section data-nav-theme="light" aria-labelledby={`${section.id}-heading`} className={className}>
      <div className={homeSectionWidthClass}>{children}</div>
    </section>
  )
}

export function Paragraphs({ text, className = '' }: { text: string[]; className?: string }) {
  return (
    <div className={`space-y-4 ${readableBodyClass} ${className}`}>
      {text.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}

/** A list with rules between items, in readable body copy. */
function DividedList({ items }: { items: string[] }) {
  return (
    <CheckList
      items={items}
      className="[&>li]:border-t [&>li]:border-ink/10 [&>li]:py-3 [&>li]:!text-body [&>li:first-child]:border-t-0 [&>li:first-child]:pt-0 [&>li:last-child]:pb-0"
    />
  )
}

function Cards({ section }: { section: Of<'cards'> }) {
  return (
    <Frame section={section}>
      <Heading section={section} centered />
      <ul className="mt-8 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2">
        {section.items.map(({ Icon, name, body }) => (
          <li key={name} className="rounded-surface border border-navy/[0.09] bg-paper p-6">
            <FeatureHeading Icon={Icon} large>
              {name}
            </FeatureHeading>
            <p className={`mt-3 ${readableBodyClass}`}>{body}</p>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function Statement({ section }: { section: Of<'statement'> }) {
  return (
    <Frame section={section}>
      <Heading section={section} centered />
      <Paragraphs text={section.paragraphs} className="mx-auto mt-4 max-w-2xl text-center" />
    </Frame>
  )
}

function Deliverables({ section }: { section: Of<'deliverables'> }) {
  return (
    <Frame section={section} className={`bg-bone-deep py-12 md:py-16 ${heroGutterClass}`}>
      <div className={splitClass}>
        <div>
          <Heading section={section} />
          {section.note && <p className={`mt-4 max-w-md ${readableBodyClass}`}>{section.note}</p>}
        </div>
        <div>
          <ul>
            {section.items.map(({ Icon, name, body }) => (
              <li key={name} className="border-t border-ink/15 py-6 first:border-t-0 first:pt-0 last:pb-0">
                <FeatureHeading Icon={Icon} large>
                  {name}
                </FeatureHeading>
                {body && <p className={`mt-2 ${readableBodyClass}`}>{body}</p>}
              </li>
            ))}
          </ul>
          {section.aside && (
            <div className="mt-8 rounded-surface border border-navy/[0.09] bg-paper p-6">
              <h3 className="text-panel-title font-semibold text-ink">{section.aside.heading}</h3>
              <p className={`mt-2 ${readableBodyClass}`}>{section.aside.body}</p>
            </div>
          )}
        </div>
      </div>
    </Frame>
  )
}

const stageColumns: Record<number, string> = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

function Stages({ section }: { section: Of<'stages'> }) {
  return (
    <Frame section={section} className={`bg-bone py-12 md:py-16 ${heroGutterClass}`}>
      <Heading section={section} centered />
      <ul className={`mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-8 ${stageColumns[section.items.length] ?? 'lg:grid-cols-3'}`}>
        {section.items.map(({ Icon, name, body }) => (
          <li key={name} className="text-center">
            {/* The icon tile, one step larger. Not numbered or connected. */}
            <span aria-hidden="true" className="mx-auto flex h-12 w-12 items-center justify-center rounded-surface bg-terracotta/[0.14]">
              <Icon size={24} strokeWidth={1.75} className="text-terracotta" />
            </span>
            <h3 className="mt-4 text-panel-title font-semibold text-ink">{name}</h3>
            <p className={`mx-auto mt-2 max-w-xs text-balance ${readableBodyClass}`}>{body}</p>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function Scope({ section }: { section: Of<'scope'> }) {
  return (
    <Frame section={section}>
      <div className={splitClass}>
        <div>
          <Heading section={section} />
          {section.note && <p className="mt-4 max-w-md text-support text-secondary">{section.note}</p>}
        </div>
        <div className="rounded-surface border border-navy/[0.09] bg-paper p-6 lg:p-8">
          <p className="mb-4 text-label font-semibold text-ink">{section.lead}</p>
          <DividedList items={section.items} />
        </div>
      </div>
    </Frame>
  )
}

function Capabilities({ section }: { section: Of<'capabilities'> }) {
  return (
    <Frame section={section}>
      <Heading section={section} />
      <div className="mt-8">
        <CapabilityRows items={section.items} readable />
      </div>
    </Frame>
  )
}

function Example({ section }: { section: Of<'example'> }) {
  return (
    <Frame section={section}>
      <div className="rounded-surface bg-bone-deep p-6 lg:p-12">
        <Heading section={section} />
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-ink/15 pt-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          <div>
            <h3 className="mb-3 text-panel-title font-semibold text-ink">{section.situationHeading}</h3>
            <Paragraphs text={section.paragraphs} />
          </div>
          <div className="border-t border-ink/15 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <h3 className="mb-4 text-panel-title font-semibold text-ink">{section.recommendationsHeading}</h3>
            <DividedList items={section.recommendations} />
          </div>
        </div>
      </div>
    </Frame>
  )
}

function Credit({ section }: { section: Of<'credit'> }) {
  return (
    <Frame section={section}>
      <div className="grid grid-cols-1 gap-4 rounded-surface bg-terracotta/[0.08] p-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 lg:p-8">
        {/* A supporting panel, so a smaller heading than a full section. */}
        <h2 id={`${section.id}-heading`} className="text-balance font-display text-title text-ink">
          {section.heading}
        </h2>
        <div>
          <Paragraphs text={section.paragraphs} />
          <TextLink href={section.link.href} className="mt-3 text-ink">
            {section.link.label}
          </TextLink>
        </div>
      </div>
    </Frame>
  )
}

function Pricing({ section }: { section: Of<'pricing'> }) {
  return (
    <Frame section={section}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <Heading section={section} />
          <Paragraphs text={section.paragraphs} className="mt-4 max-w-xl" />
          {section.link && (
            <TextLink href={section.link.href} className="mt-3 text-ink">
              {section.link.label}
            </TextLink>
          )}
        </div>
        <div className="rounded-surface border border-navy/[0.09] bg-paper p-6 lg:p-8">
          <p className="mb-4 text-label font-semibold text-ink">{section.lead}</p>
          <DividedList items={section.items} />
        </div>
      </div>
    </Frame>
  )
}

export default function ServiceSection({ section }: { section: Section }) {
  switch (section.type) {
    case 'cards':
      return <Cards section={section} />
    case 'statement':
      return <Statement section={section} />
    case 'deliverables':
      return <Deliverables section={section} />
    case 'stages':
      return <Stages section={section} />
    case 'scope':
      return <Scope section={section} />
    case 'capabilities':
      return <Capabilities section={section} />
    case 'example':
      return <Example section={section} />
    case 'credit':
      return <Credit section={section} />
    case 'pricing':
      return <Pricing section={section} />
  }
}
