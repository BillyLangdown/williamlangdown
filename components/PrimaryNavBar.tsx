'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PRIMARY_NAV } from '@/lib/navigation'

/** Height and side padding of the desktop header, as on the homepage. The
    homepage sets these on its hero wrapper; other pages use this class. */
export const primaryNavFrameClass =
  'bg-bone px-6 lg:px-8 2xl:px-12 [--hero-header:80px] lg:[--hero-header:88px]'

/* The desktop primary navigation used by every public page. It sits in the page
   flow on the bone background. Needs --hero-header from its wrapper. */
export default function PrimaryNavBar() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Main navigation"
      className="
        flex h-[var(--hero-header)] items-center justify-between gap-8
      "
    >
      <Link
        href="/"
        className="block shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink/70"
      >
        <Image src="/images/w-logo-dark.png" alt="William Langdown" width={390} height={206} priority sizes="64px" className="h-7 w-auto" />
      </Link>
      <ul className="m-0 flex list-none items-center gap-8 p-0 lg:gap-10">
        {PRIMARY_NAV.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className="
                block
                -my-2.5
                py-2.5
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-8
                focus-visible:outline-ink/70
                text-[13px]
                font-medium
                leading-none
                tracking-[-0.01em]
                text-ink
                transition-colors
                duration-200
                hover:text-terracotta
                lg:text-[14px]
              "
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
