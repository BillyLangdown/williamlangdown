'use client'

import { motion } from 'framer-motion'
import Container from '@/components/system/Container'
import { gridClass } from '@/components/system/styles'

const REVIEW_TEXT =
  'We cannot recommend William enough. Within a week we had a test site that was ready to preview, and it was absolutely brilliant. William mainly led the way with the design and he hit the brief perfectly. The level of service, detail and care he has provided us has been exceptional during this process. We could not be happier with our new site.'

export default function ReviewSection() {
  return (
    <section data-nav-theme="light" className="relative z-10 bg-bone py-section">
      <Container className={gridClass}>
        <motion.div
          className="md:col-span-10 md:col-start-2 lg:col-span-8 lg:col-start-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-display italic text-5xl text-terracotta leading-none">&ldquo;</span>
          <p className="-mt-4 text-quote text-ink">
            {REVIEW_TEXT}
          </p>
          <p className="mt-6 text-support font-medium text-ink">Building Ventilation Services Ltd</p>
        </motion.div>
      </Container>
    </section>
  )
}
