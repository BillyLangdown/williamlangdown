import Image from 'next/image'
import SectionHeading from '@/components/system/SectionHeading'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass, readableBodyClass } from '@/components/system/styles'

/* The compositions a case study is built from. Image led: project media is
   shown whole, at its own proportions, with square corners. */

export type Media = { src: string; alt: string; width: number; height: number }

const surfaces = { bone: 'bg-bone', tint: 'bg-bone-deep' }
export const caseSplitClass = 'grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-16'

/** One chapter of the narrative. */
export function CaseSection({
  id,
  heading,
  intro,
  surface = 'bone',
  centered = false,
  children,
}: {
  id: string
  heading: string
  intro?: string
  surface?: keyof typeof surfaces
  centered?: boolean
  children: React.ReactNode
}) {
  return (
    <section data-nav-theme="light" aria-labelledby={`${id}-heading`} className={`py-12 md:py-16 ${surfaces[surface]} ${heroGutterClass}`}>
      <div className={homeSectionWidthClass}>
        <SectionHeading id={`${id}-heading`} title={heading} intro={intro} centered={centered} />
        <div className="mt-8 space-y-12 lg:space-y-16">{children}</div>
      </div>
    </section>
  )
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-balance text-card-title font-semibold text-ink">{children}</h3>
}

export function Prose({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`max-w-xl space-y-4 ${readableBodyClass} ${className}`}>{children}</div>
}

/** A statement the work turned on. */
export function Statement({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`max-w-3xl text-balance font-display text-title text-ink ${className}`}>{children}</p>
}

/** Subheading and copy beside an image, or beside any second column. */
export function Split({
  title,
  children,
  aside,
  reverse = false,
}: {
  title?: string
  children: React.ReactNode
  aside: React.ReactNode
  reverse?: boolean
}) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div className={reverse ? 'lg:order-2' : ''}>
        {title && <SubHeading>{title}</SubHeading>}
        <Prose className={title ? 'mt-3' : ''}>{children}</Prose>
      </div>
      {aside && <div>{aside}</div>}
    </div>
  )
}

export function Figure({
  media,
  caption,
  framed = false,
  sizes = '(min-width: 1344px) 1254px, calc(100vw - 32px)',
  className = '',
  priority = false,
}: {
  media: Media
  /** For a page's lead image. */
  priority?: boolean
  caption?: React.ReactNode
  /** A hairline, for captures that would otherwise dissolve into the page. */
  framed?: boolean
  sizes?: string
  className?: string
}) {
  return (
    <figure className={className}>
      <div className={framed ? 'border border-ink/10' : ''}>
        <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes={sizes} priority={priority} fetchPriority={priority ? 'high' : undefined} className="h-auto w-full" />
      </div>
      {caption && <figcaption className="mt-3 text-support text-secondary">{caption}</figcaption>}
    </figure>
  )
}

const half = '(min-width: 1344px) 600px, (min-width: 1024px) 46vw, calc(100vw - 32px)'
const third = '(min-width: 1344px) 400px, (min-width: 640px) 31vw, calc(100vw - 32px)'

export function HalfFigure(props: Omit<React.ComponentProps<typeof Figure>, 'sizes'>) {
  return <Figure {...props} sizes={half} />
}

export function Gallery({ items, framed = false }: { items: { media: Media; caption?: React.ReactNode }[]; framed?: boolean }) {
  return (
    <div className={`grid grid-cols-1 gap-6 ${items.length === 2 ? 'md:grid-cols-2' : 'sm:grid-cols-3'}`}>
      {items.map((item) => (
        <Figure key={item.media.src} media={item.media} caption={item.caption} framed={framed} sizes={items.length === 2 ? half : third} />
      ))}
    </div>
  )
}

/** Ruled rows, with an optional bold first line. */
export function RuledList({ items }: { items: (string | { title: string; body: string })[] }) {
  return (
    <ul className="border-t border-ink/15">
      {items.map((item) => (
        <li key={typeof item === 'string' ? item : item.title} className="border-b border-ink/15 py-3">
          {typeof item === 'string' ? (
            <span className="text-body text-ink">{item}</span>
          ) : (
            <>
              <p className="text-label font-semibold text-ink">{item.title}</p>
              <p className={`mt-1 ${readableBodyClass}`}>{item.body}</p>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}

/** Unboxed columns under heavier rules. */
export function Columns({ items }: { items: { title: string; body: React.ReactNode }[] }) {
  return (
    <ul className={`grid grid-cols-1 gap-8 ${items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {items.map((item) => (
        <li key={item.title} className="border-t-2 border-ink/20 pt-4">
          <h4 className="text-panel-title font-semibold text-ink">{item.title}</h4>
          <div className={`mt-2 space-y-3 ${readableBodyClass}`}>{item.body}</div>
        </li>
      ))}
    </ul>
  )
}

export function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-surface border border-navy/[0.09] bg-paper p-6 lg:p-8 ${className}`}>{children}</div>
}
