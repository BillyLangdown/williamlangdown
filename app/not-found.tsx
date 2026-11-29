import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import TextLink from '@/components/system/TextLink'
import { homeSectionWidthClass } from '@/components/home/sectionWidth'
import { heroGutterClass, primaryButtonClass } from '@/components/system/styles'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Page not found | William Langdown' }

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="bg-bone">
        <section data-nav-theme="light" aria-labelledby="not-found-heading" className={`min-h-[60vh] py-12 md:py-16 ${heroGutterClass}`}>
          <div className={homeSectionWidthClass}>
            <h1 id="not-found-heading" className="text-balance font-display text-section text-ink">
              Page not found
            </h1>
            <p className="mt-3 max-w-xl text-lead text-secondary">
              The page you&rsquo;re looking for doesn&rsquo;t exist or has been removed.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2">
              <Link href="/" className={primaryButtonClass}>
                Back to home
              </Link>
              <TextLink href="/services">Explore services</TextLink>
            </div>
          </div>
        </section>
      </main>
      <Footer system />
    </>
  )
}
