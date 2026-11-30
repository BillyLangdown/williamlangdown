import type { Metadata } from 'next'
import { articleSettings } from '@/lib/article/settings'
import { absoluteUrl, SITE_NAME } from '@/lib/site'
import type { Guide } from '@/lib/guides'

/** Search and sharing metadata for a guide written in code. */
export function guideMetadata(guide: Guide): Metadata {
  const { metaTitle, metaDescription } = articleSettings(guide.slug)
  const title = metaTitle ?? `${guide.title} | ${SITE_NAME}`
  const description = metaDescription ?? guide.description
  const url = absoluteUrl(`/blog/${guide.slug}`)
  // A vector cover names a raster copy, which sharing sites can display.
  const share = guide.cover.share ?? guide.cover.src
  const image = { url: absoluteUrl(share), width: guide.cover.width, height: guide.cover.height, alt: guide.cover.alt }
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_GB',
      type: 'article',
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      authors: [SITE_NAME],
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}
