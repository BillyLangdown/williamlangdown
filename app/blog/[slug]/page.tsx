import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import ArticleLayout from '@/components/article/ArticleLayout'
import { portableTextComponents } from '@/components/article/portableText'
import { sanityMedia } from '@/components/case-study/content/media'
import { getBlogPost, getBlogPosts } from '@/lib/queries'
import { urlFor } from '@/sanity/client'
import { articleSettings } from '@/lib/article/settings'
import { outline, wordsInBlocks } from '@/lib/article/text'
import type { Metadata } from 'next'

export const revalidate = 3600

interface Props {
  params: Promise<{ slug: string }>
}

async function find(slug: string) {
  try {
    return await getBlogPost(slug)
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await find(slug)
  if (!post) return {}
  const settings = articleSettings(slug)
  const title = settings.metaTitle ?? `${post.title.trim()} | William Langdown`
  const description = settings.metaDescription ?? post.description.trim()
  const url = `https://williamlangdown.com/blog/${slug}`
  const image = post.coverImage ? urlFor(post.coverImage).width(1200).height(630).url() : undefined
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'William Langdown',
      locale: 'en_GB',
      type: 'article',
      publishedTime: post.publishedAt,
      authors: ['William Langdown'],
      ...(image && { images: [{ url: image, width: 1200, height: 630 }] }),
    },
    twitter: { card: 'summary_large_image', title, description, ...(image && { images: [image] }) },
  }
}

export async function generateStaticParams() {
  try {
    const posts = await getBlogPosts()
    return posts.map((p) => ({ slug: p.slug.current }))
  } catch {
    return []
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await find(slug)
  if (!post) notFound()

  const body = post.body ?? []
  const { byKey, headings } = outline(body)
  // Only the alt text written in the CMS. Without it the cover is decorative.
  const media = sanityMedia(post.coverImage, '')

  return (
    <ArticleLayout
      slug={slug}
      title={post.title.trim()}
      summary={post.description.trim()}
      publishedAt={post.publishedAt}
      words={wordsInBlocks(body)}
      headings={headings}
      cover={media && { ...media, ogImage: urlFor(post.coverImage!).width(1200).height(630).url() }}
    >
      <PortableText value={body} components={portableTextComponents(byKey)} />
    </ArticleLayout>
  )
}
