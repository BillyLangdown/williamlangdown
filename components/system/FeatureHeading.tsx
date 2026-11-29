import type { LucideIcon } from 'lucide-react'

/**
 * A Lucide icon in the terracotta tile beside a semibold heading, as used by the
 * homepage's business functions. The tile matches the one in GrowthIntro.
 */
export default function FeatureHeading({
  Icon,
  children,
  as: Heading = 'h3',
  large = false,
}: {
  Icon: LucideIcon
  children: React.ReactNode
  as?: 'h3' | 'h4'
  /** 18px heading, for the commercial service pages. */
  large?: boolean
}) {
  return (
    // Top aligned, so tiles and first heading lines match across a row even
    // when one heading wraps.
    <div className="flex items-start gap-3">
      <span aria-hidden="true" className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-control bg-terracotta/[0.14]">
        <Icon size={18} strokeWidth={1.75} className="text-terracotta" />
      </span>
      {/* 6px centres a single line on the 34px tile. */}
      <Heading className={`font-sans font-semibold text-ink ${large ? 'pt-1 text-panel-title' : 'pt-[6px] text-label'}`}>{children}</Heading>
    </div>
  )
}
