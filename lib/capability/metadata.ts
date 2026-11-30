import type { Metadata } from 'next'
import { OG_IMAGE, absoluteUrl, SITE_NAME } from '@/lib/site'
import type { CapabilityContent } from '@/lib/capability/types'

export function capabilityMetadata({ path, meta }: CapabilityContent): Metadata {
  const { title, description, image = OG_IMAGE } = meta
  const url = absoluteUrl(path)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [image], siteName: SITE_NAME, locale: 'en_GB', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}
