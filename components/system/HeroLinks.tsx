import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import BookingCta from '@/components/booking/BookingCta'
import type { BookingLocation } from '@/lib/booking'

/* A photo hero's actions on phones: two text links in equal columns at the foot
   of the image. The booking link leads with a solid, thicker terracotta rule and
   an arrow. The labels are short so each stays on one line down to 320px. */
const link =
  'flex min-h-12 items-end whitespace-nowrap border-b pb-3 text-[13px] text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone min-[375px]:text-[15px]'

export default function HeroLinks({
  location,
  topic,
  href,
  label,
  className = '',
}: {
  /** Leave out where no call is offered; the second link then stands alone. */
  location?: BookingLocation
  topic?: string
  /** The second link, beside the booking one. */
  href: string
  label: string
  className?: string
}) {
  return (
    <div className={`grid grid-cols-2 gap-4 min-[375px]:gap-5 ${className}`}>
      {location && (
        <BookingCta location={location} topic={topic} label="Book a free call" className={`${link} justify-between border-b-2 !border-terracotta font-semibold`}>
          <Arrow className="mb-1 hidden text-terracotta-light min-[360px]:block" />
        </BookingCta>
      )}
      <Link href={href} className={`${link} border-bone/40 font-medium`}>
        {label}
      </Link>
    </div>
  )
}
