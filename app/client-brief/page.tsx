import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Questionnaire from './Questionnaire'

export const metadata: Metadata = {
  title: 'New Project Brief | William Langdown',
  description: 'Fill in a few details about your project so I can hit the ground running.',
  alternates: { canonical: 'https://williamlangdown.com/client-brief' },
  robots: { index: false, follow: false },
}

export default function ClientBriefPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-bone">
        <Questionnaire />
        <p className="mx-auto max-w-2xl px-6 pb-10 text-center text-support text-secondary">
          Your answers are emailed to me and used to plan your project. Please do not include passwords. See the{' '}
          <Link href="/privacy-policy" className="text-ink underline underline-offset-4 hover:text-terracotta">
            privacy policy
          </Link>
          .
        </p>
      </main>
      <Footer system />
    </>
  )
}
