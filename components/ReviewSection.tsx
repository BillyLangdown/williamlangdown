'use client'

import { motion } from 'framer-motion'
import Container from '@/components/system/Container'
import { gridClass } from '@/components/system/styles'
import { REVIEWS } from '@/lib/reviews'

const review = REVIEWS[0]

export default function ReviewSection() {
  return (
    <section data-nav-theme="light" aria-label="Client review" className="relative z-10 bg-bone py-section">
      <Container className={gridClass}>
        <motion.figure
          className="md:col-span-10 md:col-start-2 lg:col-span-8 lg:col-start-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span aria-hidden="true" className="font-display italic text-5xl text-navy leading-none">&ldquo;</span>
          <blockquote className="-mt-4 text-quote text-ink">{review.text}</blockquote>
          <figcaption className="mt-6 text-support font-medium text-ink">{review.company}</figcaption>
        </motion.figure>
      </Container>
    </section>
  )
}
