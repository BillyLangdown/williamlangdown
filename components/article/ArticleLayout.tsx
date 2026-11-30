import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import ClosingCta from '@/components/system/ClosingCta'
import { MESSAGE_HREF } from '@/lib/booking'
import SectionHeading from '@/components/system/SectionHeading'
import TextLink from '@/components/system/TextLink'
import ArticlePreview from '@/components/articles/ArticlePreview'
import ArticleAuthor from '@/components/article/ArticleAuthor'
import { ServiceRecommendation } from '@/components/article/blocks'
import { ContentsDisclosure, ContentsSidebar } from '@/components/article/TableOfContents'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass, innerSectionClass } from '@/components/system/styles'
import { getAllPosts } from '@/lib/articles'
import { articleSettings } from '@/lib/article/settings'
import { contentsHeadings, readingMinutes, showContents, type Heading } from '@/lib/article/text'
import { articleSchema, breadcrumbSchema, graph } from '@/lib/schema'

const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export interface ArticleProps {
  slug: string
  title: string
  summary: string
  publishedAt: string
  /** Only for a meaningful change to the content. */
  updatedAt?: string
  words: number
  headings: Heading[]
  /** The existing cover, shown whole. */
  cover?: { src: string; alt: string; width: number; height: number; ogImage?: string }
  children: React.ReactNode
}

const Dot = () => (
  <span aria-hidden="true" className="text-terracotta">
    &middot;
  </span>
)

/* Header and body share these columns, so the title sits over the text. */
const columnsClass = 'lg:grid lg:grid-cols-[minmax(0,14rem)_minmax(0,45rem)] lg:justify-center lg:gap-16'
const singleClass = 'mx-auto max-w-[45rem]'

export default async function ArticleLayout({ slug, title, summary, publishedAt, updatedAt, words, headings, cover, children }: ArticleProps) {
  const path = `/blog/${slug}`
  const { related, recommendation } = articleSettings(slug)
  const all = await getAllPosts()
  const relatedPosts = related.flatMap((s) => all.filter((p) => p.slug.current === s && s !== slug)).slice(0, 3)
  const covers = relatedPosts.every((p) => p.coverImage || p.localCover)
  const contents = showContents(headings, words)
  const listed = contentsHeadings(headings)
  const wrap = contents ? columnsClass : ''
  const column = contents ? 'mx-auto max-w-[45rem] lg:mx-0 lg:max-w-none' : singleClass
  const spacer = contents && <div aria-hidden="true" className="hidden lg:block" />

  return (
    <>
      <JsonLd
        data={graph(
          articleSchema({ title, description: summary, path, publishedAt, updatedAt, image: cover?.ogImage }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Articles', path: '/blog' },
            { name: title, path },
          ]),
        )}
      />
      <Nav />
      <main className="bg-bone">
        <article>
          <header data-nav-theme="light" className={`bg-bone pb-8 pt-2 md:pt-4 ${heroGutterClass}`}>
            <div className={`${homeSectionWidthClass} ${wrap}`}>
              {spacer}
              <div className={column}>
                <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-support font-semibold text-secondary hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy">
                  <span aria-hidden="true">&larr;</span> All articles
                </Link>
                <h1 className="mt-3 max-w-[22ch] text-balance font-display text-page text-ink">{title}</h1>
                <p className="mt-4 text-lead text-secondary">{summary}</p>
                <div className="mt-6 flex items-center gap-3">
                  <Image src="/images/portrait.jpg" alt="" width={44} height={44} sizes="44px" className="h-11 w-11 shrink-0 rounded-surface object-cover object-[50%_20%] grayscale" />
                  <div className="text-support text-secondary">
                    <p className="font-semibold text-ink">William Langdown</p>
                    <p className="flex flex-wrap gap-x-2">
                      <time dateTime={publishedAt}>{date.format(new Date(publishedAt))}</time>
                      {updatedAt && (
                        <>
                          <Dot />
                          <span>
                            Updated <time dateTime={updatedAt}>{date.format(new Date(updatedAt))}</time>
                          </span>
                        </>
                      )}
                      <Dot />
                      <span>{readingMinutes(words)} min read</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {cover && (
            <div className={`bg-bone ${heroGutterClass}`}>
              {/* Never cropped. Tall images are limited in height and centred. */}
              <div className={`${homeSectionWidthClass} flex justify-center bg-bone-deep`}>
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  priority
                  fetchPriority="high"
                  sizes={cover.height > cover.width ? '(min-width: 768px) 480px, 80vw' : '(min-width: 1344px) 1000px, calc(100vw - 32px)'}
                  className="h-auto max-h-[560px] w-auto max-w-full"
                />
              </div>
            </div>
          )}

          <div data-nav-theme="light" className={`bg-bone pt-8 md:pt-12 ${heroGutterClass}`}>
            {/* The sidebar is sticky within this block only, so it stops before
                the author and related reading. */}
            <div className={`${homeSectionWidthClass} ${wrap}`}>
              {contents && (
                <div className="hidden lg:block">
                  <ContentsSidebar headings={listed} />
                </div>
              )}
              <div className={column}>
                {contents && (
                  <div className="mb-8 lg:hidden">
                    <ContentsDisclosure headings={listed} />
                  </div>
                )}
                <div className="article-body">{children}</div>
              </div>
            </div>
          </div>

          <div className={`bg-bone pb-8 ${heroGutterClass}`}>
            <div className={`${homeSectionWidthClass} ${wrap}`}>
              {spacer}
              <div className={column}>
                {recommendation && <ServiceRecommendation {...recommendation} />}
                <ArticleAuthor />
              </div>
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section data-nav-theme="light" aria-labelledby="related-heading" className={innerSectionClass}>
            <div className={homeSectionWidthClass}>
              <SectionHeading id="related-heading" title="Related articles" action={<TextLink href="/blog">All articles</TextLink>} />
              <ul className={`mt-8 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 ${relatedPosts.length > 2 ? 'lg:grid-cols-3' : ''}`}>
                {relatedPosts.map((post) => (
                  <li key={post._id} className={covers ? '' : 'border-t border-ink/15 pt-4'}>
                    <ArticlePreview post={post} showCover={covers} as="h3" />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* An article with its own recommendation does not also need this. */}
        {!recommendation && (
          <ClosingCta heading="Looking for help with your business technology?" bookingLocation="article_end" links={[{ label: 'Send a message', href: MESSAGE_HREF }, { label: 'View services', href: '/services' }]}>
            Explore my consultancy services, from independent advice to hands-on implementation.
          </ClosingCta>
        )}
      </main>
      <Footer system />
    </>
  )
}
