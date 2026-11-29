import Image from 'next/image'
import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import { urlFor } from '@/sanity/client'
import type { BlogPost } from '@/lib/types'

const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

/* Unboxed preview. The title is the one link; its overlay makes the whole
   preview clickable without nesting anything interactive. */
export default function ArticlePreview({
  post,
  priority = false,
  showCover = true,
  as: Heading = 'h2',
}: {
  post: BlogPost
  priority?: boolean
  /** Off for a short related list in which not every article has a cover. */
  showCover?: boolean
  as?: 'h2' | 'h3'
}) {
  return (
    <article className="group relative flex flex-col">
      {/* Articles without a cover keep an empty panel of the same shape, so the
          titles line up across each row. */}
      {showCover && (
        <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-surface bg-bone-deep">
        {(post.coverImage || post.localCover) && (
          <Image
            src={post.coverImage ? urlFor(post.coverImage).width(960).height(600).url() : post.localCover!.src}
            alt={post.coverImage?.alt ?? post.localCover?.alt ?? ''}
            fill
            priority={priority}
            sizes="(min-width: 1344px) 400px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, calc(100vw - 32px)"
            className="object-cover"
          />
        )}
        </div>
      )}
      <Heading className="font-sans text-card-title font-semibold text-ink">
        <Link
          href={`/blog/${post.slug.current}`}
          className="rounded-control outline-none decoration-terracotta decoration-2 underline-offset-[6px] after:absolute after:inset-0 group-hover:underline focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-navy"
        >
          {post.title}
        </Link>
      </Heading>
      <p className="mt-2 line-clamp-3 text-sm leading-normal text-secondary">{post.description}</p>
      <div className="mt-4 flex items-center justify-between gap-4">
        <time dateTime={post.publishedAt} className="text-caption text-secondary">
          {date.format(new Date(post.publishedAt))}
        </time>
        <Arrow className="text-terracotta transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
      </div>
    </article>
  )
}
