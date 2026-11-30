import SectionHeading from '@/components/system/SectionHeading'
import TextLink from '@/components/system/TextLink'
import ProjectPreview from '@/components/case-study/ProjectPreview'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { servicesSectionClass } from '@/components/services/sectionFrame'
import { PROJECTS } from '@/lib/projects'

const SHOWN = ['planning-enforcement-advisory', 'building-ventilation-services-ltd']

// The case study pages' related projects grid, as proof on the Services page.
export default function ClientProjects() {
  return (
    <section data-nav-theme="light" aria-labelledby="client-work-heading" className={servicesSectionClass}>
      <div className={homeSectionWidthClass}>
        <SectionHeading id="client-work-heading" title="Client work" action={<TextLink href="/case-studies">All selected work</TextLink>} />
        <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
          {PROJECTS.filter((p) => SHOWN.includes(p.slug)).map((project) => (
            <li key={project.slug}>
              <ProjectPreview project={project} as="h3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
