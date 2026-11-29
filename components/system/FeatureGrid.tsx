import type { LucideIcon } from 'lucide-react'
import FeatureHeading from '@/components/system/FeatureHeading'

/*
 * Unboxed, informational items with the homepage business functions treatment:
 * icon tile beside a semibold heading, supporting text below, hairline rules
 * and no hover state. Two columns share row rules; three columns sit in one row.
 */
const layouts = {
  2: {
    list: 'min-[560px]:grid-cols-2',
    item: 'border-t py-6 first:border-t-0 first:pt-0 last:pb-0 min-[560px]:row-span-2 min-[560px]:grid-rows-subgrid min-[560px]:odd:pr-3 min-[560px]:even:pl-3 min-[560px]:[&:nth-child(2)]:border-t-0 min-[560px]:[&:nth-child(2)]:pt-0 min-[560px]:[&:nth-last-child(2)]:pb-0',
  },
  3: {
    list: 'lg:grid-cols-3 lg:gap-x-6',
    item: 'border-t py-6 first:border-t-0 first:pt-0 last:pb-0 lg:row-span-2 lg:grid-rows-subgrid lg:border-t-0 lg:py-0',
  },
}

export default function FeatureGrid({
  columns,
  items,
}: {
  columns: keyof typeof layouts
  items: { Icon: LucideIcon; name: string; body: string }[]
}) {
  return (
    <ul className={`grid grid-cols-1 ${layouts[columns].list}`}>
      {items.map(({ Icon, name, body }) => (
        <li key={name} className={`grid content-start border-ink/10 ${layouts[columns].item}`}>
          <FeatureHeading Icon={Icon}>{name}</FeatureHeading>
          <p className="mt-2 text-sm leading-normal text-secondary">{body}</p>
        </li>
      ))}
    </ul>
  )
}
