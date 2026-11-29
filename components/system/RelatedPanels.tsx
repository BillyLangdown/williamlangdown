import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import SectionHeading from '@/components/system/SectionHeading'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { gridClass, innerSectionClass, readableBodyClass } from '@/components/system/styles'

/** Two compact horizontal panels linking onwards. */
export default function RelatedPanels({
  heading,
  items,
}: {
  heading: string
  items: { href: string; name: string; body: string; cta: string }[]
}) {
  return (
    <section data-nav-theme="light" aria-labelledby="related-heading" className={innerSectionClass}>
      <div className={homeSectionWidthClass}>
        <SectionHeading id="related-heading" title={heading} />
        <ul className={`mt-8 ${gridClass} gap-y-4`}>
          {items.map((item) => (
            <li key={item.href} className="md:col-span-6">
              {/* One link: the whole panel. */}
              <Link
                href={item.href}
                className="group flex h-full items-center justify-between gap-6 rounded-surface border border-navy/[0.09] bg-paper p-6 transition-colors hover:border-navy/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <span>
                  <h3 className="text-panel-title font-semibold text-ink">{item.name}</h3>
                  <span className={`mt-2 block ${readableBodyClass}`}>{item.body}</span>
                  <span className="mt-3 inline-block text-support font-semibold text-terracotta-deep underline decoration-2 underline-offset-[6px]">
                    {item.cta}
                  </span>
                </span>
                <Arrow className="text-terracotta-deep transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
