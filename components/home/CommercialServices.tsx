import ServiceCards from '@/components/ServiceCards'
import SectionHeading from '@/components/system/SectionHeading'
import BackgroundWord from '@/components/BackgroundWord'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass } from '@/components/system/styles'

/* Defaults are the homepage's. Capability pages pass their own wording and the
   topic the visitor was reading about. */
export default function CommercialServices({
  title = 'How can I help your business?',
  intro = 'Bring me the problem or the question. You don’t need to know which of these it comes under.',
  topic,
  gapAbove = false,
}: {
  title?: string
  intro?: string
  topic?: string
  /** From lg, room above the heading, for when a photograph sits directly over it (Services). */
  gapAbove?: boolean
} = {}) {
  return (
    <section
      id="services"
      data-nav-theme="light"
      aria-labelledby="services-heading"
      className={`relative z-10 overflow-hidden bg-bone pb-section-compact pt-8 md:pt-10 ${gapAbove ? 'lg:pb-4 lg:pt-12' : 'lg:pb-6 lg:pt-6'} ${heroGutterClass}`}
    >
      <BackgroundWord word="How" color="#10233F" opacity={0.045} vertical parallax className="right-2 top-6 max-md:hidden md:right-4 md:top-12 lg:right-8" />
      <div className={`relative z-10 ${homeSectionWidthClass}`}>
        <SectionHeading
          id="services-heading"
          centeredFromMd
          title={title}
          intro={intro}
        />
        <ServiceCards topic={topic} />
      </div>
    </section>
  )
}
