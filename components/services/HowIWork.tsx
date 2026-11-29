import { Search, Signpost, Wrench } from 'lucide-react'
import FeatureHeading from '@/components/system/FeatureHeading'
import SectionHeading from '@/components/system/SectionHeading'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { servicesSectionClass } from '@/components/services/sectionFrame'

// Not numbered or connected: these are not compulsory stages.
const groups = [
  {
    Icon: Search,
    name: 'Understanding your business',
    body: 'Reviewing your existing processes, software and requirements to establish what needs to change.',
  },
  {
    Icon: Signpost,
    name: 'Finding the right solution',
    body: 'Assessing the available options and recommending improvements that make sense for your business, budget and existing systems.',
  },
  {
    Icon: Wrench,
    name: 'Putting improvements into practice',
    body: 'Where implementation is required, developing, testing and introducing the agreed solution.',
  },
]

export default function HowIWork() {
  return (
    <section data-nav-theme="light" aria-labelledby="approach-heading" className={servicesSectionClass}>
      <div className={`${homeSectionWidthClass} grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-16`}>
        <div>
          <SectionHeading
            id="approach-heading"
            title="Understanding the problem before choosing the technology"
            intro="I start by understanding how your business operates, what is causing difficulties and what you want to improve. The technology should follow from that understanding, rather than dictate it."
          />
          <p className="mt-4 max-w-xl text-body text-secondary">
            You can ask me for advice, investigation or implementation on its own.
          </p>
        </div>
        <ul>
          {groups.map(({ Icon, name, body }) => (
            <li key={name} className="border-t border-ink/10 py-6 first:border-t-0 first:pt-0 last:pb-0">
              <FeatureHeading Icon={Icon}>{name}</FeatureHeading>
              <p className="mt-2 text-sm leading-normal text-secondary">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
