import { ChevronDown } from 'lucide-react'
import TextLink from '@/components/system/TextLink'
import SectionHeading from '@/components/system/SectionHeading'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { innerSectionClass } from '@/components/system/styles'

/* Native disclosures: keyboard operable without script, and the answers are in
   the server rendered HTML. Styled like the calculator's disclosure. */
type Question = { q: string; a: string; link?: { href: string; label: string } }

function Questions({ questions, readable }: { questions: Question[]; readable: boolean }) {
  return questions.map(({ q, a, link }) => (
    <details key={q} className="group border-t border-ink/10 first:border-t-0">
      <summary className="-mx-2 flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-control px-2 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
        <h3 className="font-sans text-label font-semibold text-ink">{q}</h3>
        <ChevronDown aria-hidden="true" size={16} className="shrink-0 text-ink transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <p className={`max-w-xl pb-4 text-secondary ${readable ? 'text-body' : 'text-sm leading-normal'}`}>{a}</p>
      {link && (
        <TextLink href={link.href} className="mb-4 text-ink">
          {link.label}
        </TextLink>
      )}
    </details>
  ))
}

export default function Faq({
  questions,
  heading = 'Frequently asked questions',
  contained = false,
}: {
  questions: Question[]
  heading?: string
  /** One light surface, heading beside the questions from lg. */
  contained?: boolean
}) {
  return (
    <section data-nav-theme="light" aria-labelledby="faq-heading" className={innerSectionClass}>
      {contained ? (
        <div className={homeSectionWidthClass}>
          <div className="grid grid-cols-1 gap-6 rounded-surface border border-navy/[0.09] bg-paper p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-start lg:gap-12 lg:p-12">
            <SectionHeading id="faq-heading" title={heading} />
            <div className="[&>details:first-child>summary]:lg:pt-0">
              <Questions questions={questions} readable />
            </div>
          </div>
        </div>
      ) : (
        <div className={homeSectionWidthClass}>
          <SectionHeading id="faq-heading" title={heading} />
          <div className="mt-8 max-w-3xl">
            <Questions questions={questions} readable={false} />
          </div>
        </div>
      )}
    </section>
  )
}
