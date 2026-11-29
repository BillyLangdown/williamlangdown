import type { ServicePageKey } from '@/lib/commercial/types'

/* Each photograph's own crop and localised shading. These class names must stay
   in components/, which Tailwind scans.

   From lg the photograph fills the hero, with a soft pool of navy behind the
   text only; the rest of the image is untouched. Below lg it is an unshaded band
   above the text, so it stays visible once everything stacks. */
const pool = (strength: number) =>
  `radial-gradient(ellipse 46% 52% at 24% 50%, rgba(10,24,48,${strength}) 0%, rgba(10,24,48,${(strength * 0.85).toFixed(2)}) 55%, rgba(10,24,48,0) 100%)`

export const heroImages: Record<ServicePageKey, { src: string; position: string; shade: string }> = {
  consultation: {
    src: '/images/hero-technology-consultation.webp',
    // The dark upper left carries the text; the folds sit low and to the right.
    position: 'object-[68%_70%] lg:object-[50%_6%]',
    shade: pool(0.7),
  },
  systemsReview: {
    src: '/images/hero-business-systems-review.webp',
    // The sheets fill the lower left, so they are held low.
    position: 'object-[0%_72%] lg:object-[0%_0%]',
    shade: pool(0.8),
  },
  websiteAudit: {
    src: '/images/hero-website-audit.webp',
    // Dark upper left for the text; the routes cross towards the lower right.
    position: 'object-[48%_45%] lg:object-[50%_40%]',
    shade: pool(0.78),
  },
  implementation: {
    src: '/images/hero-technology-implementation.webp',
    // Dark upper left for the text; the routed ribbons cross the lower half.
    position: 'object-[62%_62%] lg:object-[50%_40%]',
    shade: pool(0.75),
  },
}
