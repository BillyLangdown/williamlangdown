import { getBlogPosts } from '@/lib/queries'
import { guides } from '@/lib/guides'
import type { BlogPost } from '@/lib/types'

/** Code based guides and Sanity posts as one list, newest first. */
export async function getAllPosts(): Promise<BlogPost[]> {
  let posts: BlogPost[] = []
  try {
    posts = await getBlogPosts()
  } catch (err) {
    console.error('[getAllPosts] Failed to fetch blog posts:', err)
  }

  const guidePosts: BlogPost[] = guides.map((g) => ({
    _id: `guide-${g.slug}`,
    _type: 'blogPost',
    title: g.title,
    slug: { current: g.slug },
    description: g.description,
    tags: g.tags,
    localCover: g.cover,
    publishedAt: g.publishedAt,
  }))
  return [...guidePosts, ...posts.filter((p) => !guides.some((g) => g.slug === p.slug.current))].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  )
}
