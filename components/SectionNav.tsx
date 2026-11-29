'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import NavCTA from '@/components/NavCTA'
import Container from '@/components/system/Container'
import { PRIMARY_NAV as links } from '@/lib/navigation'

/**
 * Desktop-only nav, used in place of the fixed header on the homepage:
 * sits inline at the top of the section right after the Hero instead of
 * floating over it. Mobile keeps the fixed header in Nav.tsx. Styled to
 * match Nav.tsx's desktop bar: centred, bold uppercase.
 */
export default function SectionNav() {
  const pathname = usePathname()

  return (
    <Container className="hidden md:block">
    <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center border-b border-border-light">
      <div aria-hidden />
      <nav aria-label="Secondary" className="flex items-center justify-self-center gap-11">
        {links.map(({ href, label }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className="text-xs font-extrabold uppercase tracking-wide transition-colors hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-navy"
              style={{ color: active ? '#C1613D' : '#4A463F' }}
            >
              {label}
            </Link>
          )
        })}
      </nav>
      <div className="justify-self-end">
        <NavCTA />
      </div>
    </div>
    </Container>
  )
}
