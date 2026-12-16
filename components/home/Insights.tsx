import Link from 'next/link'
import { getBlogPost } from '@/lib/queries'
import { getGuide } from '@/lib/guides'
import Container from '@/components/system/Container'
import SectionHeading from '@/components/system/SectionHeading'
import Arrow from '@/components/system/Arrow'
import BookingCta from '@/components/booking/BookingCta'
import { accentButtonClass, textLinkClass } from '@/components/system/styles'

const AGENTIC_SLUG = 'agentic-ai-and-the-small-business-admin-problem'

// Titles and descriptions come from the articles themselves, so they cannot
// drift from what is published.
async function getArticles() {
  const guides = [
    'when-should-a-business-replace-spreadsheets-with-custom-software',
    'how-much-does-business-workflow-automation-cost-uk',
  ].flatMap((slug) => {
    const g = getGuide(slug)
    return g ? [{ slug, title: g.title, description: g.description }] : []
  })

  try {
    const post = await getBlogPost(AGENTIC_SLUG)
    if (post) return [...guides, { slug: AGENTIC_SLUG, title: post.title, description: post.description }]
  } catch (err) {
    console.error('[HomeInsights] Failed to fetch article:', err)
  }
  return guides
}

export default async function Insights() {
  const articles = await getArticles()

  return (
    <section data-nav-theme="light" aria-labelledby="insights-heading" className="relative z-10 border-t border-border-light bg-bone py-section">
      <Container>
        <SectionHeading
          id="insights-heading"
          title="Insights on automation and software"
          action={
            <Link href="/blog" className={`${textLinkClass} inline-flex min-h-11 items-center text-support text-ink`}>
              All articles
            </Link>
          }
        />
        <ul className="mt-8 grid grid-cols-1 border-t border-ink/20 md:mt-12 md:grid-cols-3 md:gap-x-grid md:border-t-0">
          {articles.map((a) => (
            <li key={a.slug} className="group relative border-b border-ink/20 py-6 md:border-b-0 md:border-t md:pb-0">
              <h3 className="font-display text-title text-ink">
                <Link
                  href={`/blog/${a.slug}`}
                  className="outline-none transition-colors after:absolute after:inset-0 group-hover:underline focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-navy"
                >
                  {a.title}
                </Link>
              </h3>
              <p className="mt-3 line-clamp-3 text-support text-secondary">{a.description}</p>
              <Arrow className="mt-4 hidden text-navy transition-transform duration-200 motion-safe:group-hover:translate-x-1 md:block" />
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center md:mt-14">
          <BookingCta location="home_insights" className={accentButtonClass}>
            <Arrow />
          </BookingCta>
        </div>
      </Container>
    </section>
  )
}
