import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import ArticleLayout from '@/components/article/ArticleLayout'
import { anchorFor, plainText, wordsIn, type Heading } from '@/lib/article/text'
import type { Guide } from '@/lib/guides'
import { absoluteUrl } from '@/lib/site'

/* Guides written in code use the same layout as Sanity posts. Their headings,
   anchors, contents and reading time come from the content itself: top level
   h2 and h3 elements are given an id. */
export default function ArticleShell({ guide, children }: { guide: Guide; children: ReactNode }) {
  const anchor = anchorFor()
  const headings: Heading[] = []
  const body = Children.map((children as ReactElement<{ children: ReactNode }>).props.children, (node) => {
    if (!isValidElement(node) || (node.type !== 'h2' && node.type !== 'h3')) return node
    const element = node as ReactElement<{ id?: string; children?: ReactNode }>
    const text = plainText(element.props.children).trim()
    const id = anchor(text)
    headings.push({ id, text, level: node.type === 'h2' ? 2 : 3 })
    return cloneElement(element, { id })
  })

  return (
    <ArticleLayout
      slug={guide.slug}
      title={guide.title}
      summary={guide.description}
      publishedAt={guide.publishedAt}
      updatedAt={guide.updatedAt}
      words={wordsIn(body)}
      headings={headings}
      cover={{ ...guide.cover, ogImage: absoluteUrl(guide.cover.share ?? guide.cover.src) }}
    >
      {body}
    </ArticleLayout>
  )
}
