import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { ArticlePanel } from '@/components/article/blocks'
import { heroGutterClass } from '@/components/system/styles'
import CopyValue from './CopyValue'
import type { Metadata } from 'next'

const description = 'A simple, step-by-step guide to buying a domain and pointing it at your new website.'

/* A resource for existing website clients: not marketing, and not indexed. */
export const metadata: Metadata = {
  title: 'Setting Up Your Domain | William Langdown',
  description,
  alternates: { canonical: 'https://williamlangdown.com/domain-setup' },
  robots: { index: false, follow: false },
}

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function DomainSetupPage() {
  return (
    <>
      <Nav />
      <main className="bg-bone">
        <div data-nav-theme="light" className={`pb-section-compact pt-6 md:pt-8 ${heroGutterClass}`}>
          <div className="mx-auto max-w-[45rem]">
            <h1 className="font-display text-page text-ink">Setting up your domain</h1>
            <p className="mt-4 text-lead text-secondary">
              No technical knowledge needed. Two steps, about ten minutes, and you can stop at any point and just ask me
              to finish it for you.
            </p>

            <div className="article-body mt-8">
              <h2>What&rsquo;s a domain, exactly?</h2>
              <p>
                A domain is your website&rsquo;s address: the bit people type in, like <strong>yourbusiness.com</strong>.
                You buy it (a small yearly fee, usually £10–£15) from a company called a &ldquo;registrar,&rdquo; then tell
                it where your new website lives. That second part is what this guide walks through.
              </p>

              <h2>Step 1: buy your domain</h2>
              <p>If you already own a domain, skip to Step 2 below. If not, here&rsquo;s where to get one.</p>
              <ul>
                <li>
                  <a href="https://www.namecheap.com" {...external}>Namecheap</a> (recommended). The easiest for
                  beginners: simple checkout, no confusing add-ons or upsells.
                </li>
                <li>
                  <a href="https://www.godaddy.com" {...external}>GoDaddy</a>. A well-known alternative. Just watch out
                  for extra add-ons at checkout, you only need the domain itself.
                </li>
              </ul>
              <p>
                Already have a preferred registrar? Any of them will work fine: the steps below apply everywhere, the menu
                names just vary slightly.
              </p>

              <h2>Step 2: point it at your new site</h2>
              <p>
                This is a one-time, five-minute task. You&rsquo;re changing two settings called{' '}
                <strong>nameservers</strong>: think of them as a forwarding address that tells the internet where your site
                actually lives.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <CopyValue value="ns1.vercel-dns.com" />
                <CopyValue value="ns2.vercel-dns.com" />
              </div>

              <h3>How to enter them, in general</h3>
              <ol>
                <li>Log in to whichever site you bought your domain from.</li>
                <li>Find your domain in your account, and open its settings.</li>
                <li>Look for a section called &ldquo;Nameservers&rdquo; or &ldquo;DNS&rdquo; (sometimes under &ldquo;Manage DNS&rdquo; or &ldquo;Advanced DNS&rdquo;).</li>
                <li>Choose &ldquo;Custom&rdquo; nameservers (not the default/registrar ones).</li>
                <li>Enter the two values above, one in each box, then save.</li>
              </ol>

              <h3>If you bought from Namecheap</h3>
              <p>Domain List → Manage (next to your domain) → Nameservers → choose &ldquo;Custom DNS&rdquo; → paste in the two values.</p>
              <h3>If you bought from GoDaddy</h3>
              <p>My Products → DNS (next to your domain) → Nameservers → Change → &ldquo;Enter my own nameservers&rdquo; → paste in the two values.</p>
              <p>
                After saving, it can take anywhere from a few minutes up to 24–48 hours for your domain to fully switch
                over. That&rsquo;s completely normal, and you don&rsquo;t need to do anything else while you wait.
              </p>

              <ArticlePanel title="Not sure, or would rather I just did it?">
                <p>
                  That&rsquo;s completely fine. <Link href="/contact?service=starter">Ask me to help</Link> and tell me
                  your domain and where you bought it. Please don&rsquo;t send passwords through the form or by email:
                  we&rsquo;ll arrange access securely.
                </p>
              </ArticlePanel>
            </div>
          </div>
        </div>
      </main>
      <Footer system />
    </>
  )
}
