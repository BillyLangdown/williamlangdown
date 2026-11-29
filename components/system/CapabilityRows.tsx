import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import Arrow from '@/components/system/Arrow'
import FeatureHeading from '@/components/system/FeatureHeading'

/** One column of capability rows. With an href the whole row is the link. */
export default function CapabilityRows({
  items,
  readable = false,
}: {
  items: { href?: string; name: string; body: string; Icon: LucideIcon }[]
  /** Larger headings and body copy, for the commercial service pages. */
  readable?: boolean
}) {
  return (
    <ul>
      {items.map(({ href, name, body, Icon }) => {
        const text = (
          <div className={href ? '[&_h3]:decoration-terracotta [&_h3]:decoration-2 [&_h3]:underline-offset-[6px] group-hover:[&_h3]:underline' : ''}>
            <FeatureHeading Icon={Icon} large={readable}>
              {name}
            </FeatureHeading>
            <p className={`mt-2 text-secondary ${readable ? 'text-body' : 'text-sm leading-normal'}`}>{body}</p>
          </div>
        )
        return (
          <li key={name} className={`border-t border-ink/10 first:border-t-0 ${href ? '' : 'py-6 first:pt-0 last:pb-0'}`}>
            {href ? (
              <Link
                href={href}
                className="group flex items-center justify-between gap-6 rounded-control py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                {text}
                <Arrow className="text-terracotta transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
              </Link>
            ) : (
              text
            )}
          </li>
        )
      })}
    </ul>
  )
}
