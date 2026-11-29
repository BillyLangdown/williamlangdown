import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import { textLinkClass } from '@/components/system/styles'

/** Standalone text link with an arrow. Colour comes from className. */
export default function TextLink({
  href,
  className = 'text-ink',
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <Link href={href} className={`group inline-flex min-h-11 items-center gap-2 text-support ${textLinkClass} ${className}`}>
      {children}
      <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
    </Link>
  )
}
