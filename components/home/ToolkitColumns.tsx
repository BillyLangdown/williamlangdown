'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/* How far each column travels either side of its resting place, in pixels. The
   right side moves further, which gives the parallax. Keep it below the
   section's 52px bottom padding so nothing is clipped. */
const LEFT_DRIFT = 14
const RIGHT_DRIFT = 44

/* The toolkit's two staggered columns with a decorative rule between them. The
   drift and the rule are from lg only, where the columns sit side by side.
   Reduced motion keeps everything still. */
export default function ToolkitColumns({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [sideBySide, setSideBySide] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const sync = () => setSideBySide(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  const moving = sideBySide && !reduceMotion
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const leftY = useTransform(scrollYProgress, (p) => (moving ? (0.5 - p) * 2 * LEFT_DRIFT : 0))
  const rightY = useTransform(scrollYProgress, (p) => (moving ? (0.5 - p) * 2 * RIGHT_DRIFT : 0))
  // The mark travels the rule from top to bottom; its own height is 4rem.
  const markTop = useTransform(scrollYProgress, (p) => {
    const along = reduceMotion ? 0 : Math.min(1, Math.max(0, (p - 0.2) / 0.6))
    return `calc((100% - 4rem) * ${along})`
  })

  return (
    <div
      ref={ref}
      className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_1px_minmax(0,2fr)] lg:items-start lg:gap-x-10"
    >
      <motion.div style={{ y: leftY }} className="min-w-0">
        {left}
      </motion.div>
      <div aria-hidden="true" className="relative hidden self-stretch bg-ink/15 lg:block">
        <motion.span style={{ top: markTop }} className="absolute -left-px h-16 w-[3px] bg-terracotta" />
      </div>
      {/* Stacked below lg, the calculator gets its own full-width band so it
          does not read as one more row of the list above. The negative margins
          cancel the section's side and bottom padding. */}
      <motion.div
        style={{ y: rightY }}
        className="min-w-0 max-lg:-mx-4 max-lg:mt-6 max-lg:bg-bone-deep max-lg:px-4 max-lg:py-12 max-md:-mb-14 md:max-lg:-mx-6 md:max-lg:-mb-[52px] md:max-lg:px-6 lg:mt-[clamp(2rem,calc(100svh_-_832px),8rem)]"
      >
        {right}
      </motion.div>
    </div>
  )
}
