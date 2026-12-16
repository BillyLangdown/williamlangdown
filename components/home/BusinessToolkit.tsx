import BusinessFunctions from '@/components/home/BusinessFunctions'
import AutomationSavingsCalculator from '@/components/tools/AutomationSavingsCalculator'
import CalculatorDisclosure from '@/components/home/CalculatorDisclosure'
import ToolkitColumns from '@/components/home/ToolkitColumns'
import SectionHeading from '@/components/system/SectionHeading'
import BackgroundWord from '@/components/BackgroundWord'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { accentButtonClass, heroGutterClass } from '@/components/system/styles'
import BookingCta from '@/components/booking/BookingCta'
import Arrow from '@/components/system/Arrow'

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
            <CalculatorDisclosure title="What could you get back?" hint="Work out the time and money automation could save you.">
              <AutomationSavingsCalculator />
            </CalculatorDisclosure>
          }
        />

        <div className="mt-6 flex justify-center">
          <BookingCta location="home_toolkit" className={accentButtonClass}>
            <Arrow />
          </BookingCta>
        </div>
      </div>
    </section>
  )
}
