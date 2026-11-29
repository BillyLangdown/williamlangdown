import { urlFor } from '@/sanity/client'
import type { CaseStudy, SanityImage } from '@/lib/types'
import type { Media } from '@/components/case-study/blocks'

/** A Sanity image at its own proportions, read from the asset id. */
export function sanityMedia(image: SanityImage | undefined, alt: string): Media | undefined {
  const ref = (image as { asset?: { _ref?: string; _id?: string } } | undefined)?.asset
  const size = (ref?._ref ?? ref?._id)?.match(/-(\d+)x(\d+)-/)
  if (!image || !size) return undefined
  const width = Math.min(Number(size[1]), 2400)
  const height = Math.round((Number(size[2]) * width) / Number(size[1]))
  return { src: urlFor(image).width(width).quality(90).url(), alt: image.alt ?? alt, width, height }
}

export type StudyProps = { study: CaseStudy }
