import Image from 'next/image'
import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import type { Project } from '@/lib/projects'

/* The article preview's pattern for projects: the title is the one link and its
   overlay makes the whole preview clickable. The image is never cropped. */
export default function ProjectPreview({
  project,
  featured = false,
  priority = false,
  as: Heading = 'h2',
}: {
  project: Project
  featured?: boolean
  priority?: boolean
  as?: 'h2' | 'h3'
}) {
  const { image } = project
  return (
    <article className={`group relative ${featured ? 'grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-12' : 'flex flex-col'}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={featured ? '(min-width: 1344px) 750px, (min-width: 1024px) 56vw, calc(100vw - 32px)' : '(min-width: 1344px) 600px, (min-width: 768px) 46vw, calc(100vw - 32px)'}
        className="h-auto w-full"
      />
      <div className={featured ? '' : 'mt-4'}>
        <Heading className={featured ? 'text-balance font-display text-section text-ink' : 'text-card-title font-semibold text-ink'}>
          <Link
            href={`/case-studies/${project.slug}`}
            className="rounded-control outline-none decoration-terracotta decoration-2 underline-offset-[6px] after:absolute after:inset-0 group-hover:underline focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-navy"
          >
            {project.name}
          </Link>
        </Heading>
        <p className={`mt-3 ${featured ? 'text-lead text-ink' : 'text-body text-ink'}`}>{project.objective}</p>
        <p className="mt-2 text-body text-secondary">{project.summary}</p>
        <span aria-hidden="true" className="mt-4 inline-flex items-center gap-2 text-support font-semibold text-terracotta-deep">
          Read the case study
          <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}
