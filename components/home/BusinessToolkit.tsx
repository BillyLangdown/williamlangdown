import BusinessFunctions from '@/components/home/BusinessFunctions'
import AutomationSavingsCalculator from '@/components/tools/AutomationSavingsCalculator'
import ToolkitColumns from '@/components/home/ToolkitColumns'
import SectionHeading from '@/components/system/SectionHeading'
import BackgroundWord from '@/components/BackgroundWord'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass } from '@/components/system/styles'

// The grid and calculator are separate components, so either one can be moved
// or removed on its own.
export default function BusinessToolkit() {
  return (
    <section
      data-nav-theme="light"
      aria-labelledby="toolkit-heading"
      className={`relative z-10 overflow-hidden bg-bone py-[38px] md:py-[52px] lg:py-8 lg:[@media(min-height:900px)]:py-[52px] ${heroGutterClass}`}
    >
      <BackgroundWord word="Where" color="#10233F" opacity={0.025} parallax className="-left-1 top-10 md:top-12" />
      <div className={`relative z-10 ${homeSectionWidthClass}`}>
        <SectionHeading
          id="toolkit-heading"
          title="Where technology can help"
          intro="From individual processes to the systems your business relies on every day."
        />

        {/* Both keep their natural heights. From lg the right column starts
            lower, so the section grows to fit it. */}
        <ToolkitColumns
          left={<BusinessFunctions />}
          right={
            <>
              <h3 className="mb-4 text-balance font-display text-title text-ink">What could you get back?</h3>
              <AutomationSavingsCalculator />
            </>
          }
        />
      </div>
    </section>
  )
}
