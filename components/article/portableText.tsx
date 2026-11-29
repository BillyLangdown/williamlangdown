import Link from 'next/link'
import type { PortableTextComponents } from '@portabletext/react'
import { ArticleFigure, ArticleTable } from '@/components/article/blocks'
import { sanityMedia } from '@/components/case-study/content/media'
import { internalHref, type Heading } from '@/lib/article/text'
import type { SanityImage } from '@/lib/types'

/* Typography comes from .article-body. This maps CMS blocks to markup, with
   anchors from the generated outline. */
export function portableTextComponents(outline: Record<string, Heading>): PortableTextComponents {
  const heading = (Tag: 'h2' | 'h3') =>
    function ArticleHeading({ value, children }: { value: { _key?: string }; children?: React.ReactNode }) {
      const item = value._key ? outline[value._key] : undefined
      const Level = item ? (`h${item.level}` as const) : Tag
      return <Level id={item?.id}>{children}</Level>
    }

  return {
    block: { h2: heading('h2'), h3: heading('h3') },
    marks: {
      link: ({ value, children }) => {
        const href = internalHref(value?.href ?? '')
        if (href.startsWith('/')) return <Link href={href}>{children}</Link>
        return (
          <a href={href} target={value?.blank ? '_blank' : undefined} rel={value?.blank ? 'noopener noreferrer' : undefined}>
            {children}
          </a>
        )
      },
    },
    types: {
      image: ({ value }: { value: SanityImage & { caption?: string } }) => {
        const media = sanityMedia(value, value.caption ?? '')
        return media ? <ArticleFigure {...media} caption={value.caption} /> : null
      },
      // The shape used by Sanity's table plugin. The schema has no table type
      // yet, so nothing in the CMS produces this today.
      table: ({ value }: { value: { caption?: string; rows?: { _key: string; cells: string[] }[] } }) => {
        const [head, ...rows] = value.rows ?? []
        return head ? <ArticleTable caption={value.caption ?? 'Comparison'} head={head.cells} rows={rows.map((r) => r.cells)} /> : null
      },
    },
  }
}
