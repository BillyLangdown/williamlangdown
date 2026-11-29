import type { Metadata } from 'next'
import { OG_IMAGE, absoluteUrl } from '@/lib/site'
import type { CommercialService } from './types'

export function commercialMetadata({ meta: { title, description }, path }: CommercialService): Metadata {
  const url = absoluteUrl(path)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [OG_IMAGE], siteName: 'William Langdown', locale: 'en_GB', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}
