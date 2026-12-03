import { AppWindow, CodeXml, Settings2, Sparkles, Unplug, Workflow } from 'lucide-react'
import CapabilityRows from '@/components/system/CapabilityRows'
import SectionHeading from '@/components/system/SectionHeading'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { servicesSectionClass } from '@/components/services/sectionFrame'

// Capabilities, not packages: no prices here.
export const expertise = [
  {
    href: '/services/technology-support',
    name: 'Microsoft 365, Google Workspace and business software',
    body: 'Choose, set up and improve the tools you use, and look into problems with them.',
    Icon: Settings2,
  },
  {
    href: '/services/workflow-automation',
    name: 'Workflow automation',
    body: 'Reduce repetitive work, unnecessary administration and manual processes.',
    Icon: Workflow,
  },
  {
    href: '/services/software-integrations',
    name: 'Software integrations',
    body: 'Connect existing software so information can move between systems without duplicate work.',
    Icon: Unplug,
  },
  {
    href: '/services/ai-implementation',
    name: 'AI implementation',
    body: 'Identify where artificial intelligence can provide practical value and implement it appropriately.',
    Icon: Sparkles,
  },
  {
    href: '/services/custom-software',
    name: 'Custom software',
    body: 'Develop internal tools and software around the specific requirements of your business.',
    Icon: CodeXml,
  },
  {
    href: '/services/web-digital',
    name: 'Website design and development',
    body: 'Improve how your business is represented online and how customers interact with it.',
    Icon: AppWindow,
  },
]

export default function ExpertiseList() {
  return (
    <section data-nav-theme="light" aria-labelledby="expertise-heading" className={servicesSectionClass}>
      <div className={homeSectionWidthClass}>
        <SectionHeading
          id="expertise-heading"
          title="Areas of expertise"
          intro="The right technology depends on how your business operates and what you need to improve."
        />
        <div className="mt-8">
          <CapabilityRows items={expertise} />
        </div>
      </div>
    </section>
  )
}
