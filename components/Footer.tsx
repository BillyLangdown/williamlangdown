import Link from 'next/link'
import Container from '@/components/system/Container'
import { CAPABILITIES, COMMERCIAL_SERVICES } from '@/lib/navigation'
import CookiePreferencesButton from '@/components/consent/CookiePreferencesButton'

const linkGroups = [
  {
    id: 'footer-services',
    heading: 'Services',
    links: [{ href: '/services', label: 'All services' }, ...Object.values(COMMERCIAL_SERVICES)],
  },
  {
    id: 'footer-capabilities',
    heading: 'Capabilities',
    links: [...CAPABILITIES, { href: '/website-audit', label: 'UX & Conversion Audit' }],
  },
  {
    id: 'footer-explore',
    heading: 'Explore',
    links: [
      { href: '/about', label: 'About' },
      { href: '/blog', label: 'Articles' },
      { href: '/case-studies', label: 'Case Studies' },
      { href: '/contact', label: 'Contact' },
    ],
  },
]

/** `system` opts in to the design system layout. Only the homepage does so far. */
export default function Footer({ system = false }: { system?: boolean } = {}) {
  const year = new Date().getFullYear()

  const content = (
    <>
        <div
          className={
            system
              ? 'mb-12 grid grid-cols-1 gap-x-grid gap-y-12 lg:grid-cols-12'
              : 'flex flex-col lg:flex-row lg:items-start justify-between gap-10 mb-14'
          }
        >
          <div className={`flex flex-col gap-3 ${system ? 'lg:col-span-4' : ''}`}>
            <Link href="/" className="text-base font-heading font-bold tracking-tight text-bone">
              William Langdown
            </Link>
            <a
              href="mailto:hello@williamlangdown.com"
              className="text-sm transition-colors"
              style={{ color: 'rgba(246,243,238,0.55)' }}
            >
              hello@williamlangdown.com
            </a>
            <a
              href="tel:+447446856927"
              className="text-sm transition-colors"
              style={{ color: 'rgba(246,243,238,0.55)' }}
            >
              +44 7446 856927
            </a>
            <p className="text-sm" style={{ color: 'rgba(246,243,238,0.55)' }}>
              Somerset, UK, working nationwide
            </p>
          </div>

          <nav
            aria-label="Footer"
            className={`grid grid-cols-1 gap-y-8 sm:grid-cols-3 ${system ? 'gap-x-grid lg:col-span-8' : 'gap-x-12'}`}
          >
            {linkGroups.map((group) => (
              <div key={group.id}>
                <p id={group.id} className="mb-4 text-sm font-semibold text-bone">
                  {group.heading}
                </p>
                <ul aria-labelledby={group.id} className="flex flex-col gap-3">
                  {group.links.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-sm transition-colors hover:text-bone"
                        style={{ color: 'rgba(246,243,238,0.6)' }}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 pt-8 sm:flex-row sm:items-center sm:justify-between" style={{ borderTop: '1px solid rgba(246,243,238,0.12)' }}>
          <p className="text-xs" style={{ color: system ? 'rgba(246,243,238,0.6)' : 'rgba(246,243,238,0.4)' }}>
            &copy; {year} William Langdown. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6">
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center text-sm text-bone/75 transition-colors hover:text-bone">
              Privacy policy
            </Link>
            <CookiePreferencesButton className="inline-flex min-h-11 items-center text-sm text-bone/75 transition-colors hover:text-bone" />
          </div>
        </div>
    </>
  )

  return (
    <footer
      data-nav-theme="dark"
      className={`relative z-10 bg-navy ${system ? 'py-section-compact' : 'py-14 px-6'}`}
    >
      {system ? <Container>{content}</Container> : <div className="max-w-6xl mx-auto">{content}</div>}
    </footer>
  )
}
