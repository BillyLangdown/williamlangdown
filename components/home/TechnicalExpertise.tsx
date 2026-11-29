import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const expertise = [
  { href: '/services/workflow-automation', label: 'Workflow automation' },
  { href: '/services/software-integrations', label: 'Software integrations' },
  { href: '/services/ai-implementation', label: 'AI implementation' },
  { href: '/services/custom-software', label: 'Custom software' },
]

const more = [
  { href: '/services/web-digital', label: 'Website design and development' },
  { href: '/services', label: 'All consultancy services' },
]

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'

export default function TechnicalExpertise() {
  return (
    <nav aria-labelledby="expertise-heading">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:gap-6">
        <h3 id="expertise-heading" className="shrink-0 text-support font-semibold text-ink">
          My technical expertise
        </h3>
        <ul className="flex flex-wrap gap-x-7">
          {expertise.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                className={`group inline-flex min-h-11 items-center gap-2 text-support font-medium text-ink underline-offset-[6px] decoration-terracotta decoration-2 hover:underline ${focus}`}
              >
                {e.label}
                <ArrowRight aria-hidden="true" size={15} className="shrink-0 text-terracotta" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-6">
        {more.map((m) => (
          <li key={m.href}>
            <Link
              href={m.href}
              className={`inline-flex min-h-9 items-center text-support text-secondary underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink hover:decoration-terracotta ${focus}`}
            >
              {m.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
