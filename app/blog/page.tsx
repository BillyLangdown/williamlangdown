import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ArticlePreview from '@/components/articles/ArticlePreview'
import LoadMoreGrid from '@/components/articles/LoadMoreGrid'
import ClosingCta from '@/components/system/ClosingCta'
import { MESSAGE_HREF } from '@/lib/booking'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass } from '@/components/system/styles'
import { getAllPosts } from '@/lib/articles'
import JsonLd from '@/components/JsonLd'
import { graph, breadcrumbSchema } from '@/lib/schema'
import type { Metadata } from 'next'
import { OG_IMAGE } from '@/lib/site'

export const revalidate = 3600

const title = 'Business Technology & Automation Articles | William Langdown'
const description =
  'Practical articles on workflow automation, business software, AI implementation and technology improvements for UK businesses.'
const url = 'https://williamlangdown.com/blog'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [OG_IMAGE], siteName: 'William Langdown', locale: 'en_GB', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Articles', path: '/blog' }]))} />
      <Nav />
      <main className="bg-bone">
        <section data-nav-theme="light" aria-labelledby="articles-heading" className={`bg-bone pb-[38px] pt-6 md:pb-[52px] md:pt-8 ${heroGutterClass}`}>
          <div className={homeSectionWidthClass}>
            <h1 id="articles-heading" className="font-display text-section text-ink">
              Articles
            </h1>
            <p className="mt-3 max-w-2xl text-lead text-secondary">
              Practical advice on business technology, software, automation and improving the way your business operates.
            </p>

            {posts.length > 0 ? (
              <LoadMoreGrid items={posts.map((post, i) => ({ key: post._id, node: <ArticlePreview post={post} priority={i < 3} /> }))} />
            ) : (
              <p className="mt-8 text-body text-secondary">No articles are available at the moment.</p>
            )}
          </div>
        </section>

        <ClosingCta heading="Looking for help with your business technology?" bookingLocation="article_end" links={[{ label: 'Send a message', href: MESSAGE_HREF }, { label: 'View services', href: '/services' }]}>
          Explore my consultancy services, from independent advice to hands-on implementation.
        </ClosingCta>
      </main>
      <Footer system />
    </>
  )
}
