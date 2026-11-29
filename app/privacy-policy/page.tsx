import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { ArticleTable } from '@/components/article/blocks'
import CookiePreferencesButton from '@/components/consent/CookiePreferencesButton'
import { heroGutterClass, textLinkClass } from '@/components/system/styles'
import type { Metadata } from 'next'
import { OG_IMAGE } from '@/lib/site'

/* A DRAFT. It describes what the code and hosting do, as checked on 28 November
   2026. It has not had legal review. Items marked "to be confirmed" need
   William's answer. Set DRAFT to false only once they are resolved and the text
   is approved: that removes the notice and allows indexing. */
const DRAFT = true

const url = 'https://williamlangdown.com/privacy-policy'
const description = 'How William Langdown collects and uses personal information through williamlangdown.com, including cookies.'

export const metadata: Metadata = {
  title: 'Privacy Policy | William Langdown',
  description,
  alternates: { canonical: url },
  openGraph: { title: 'Privacy Policy | William Langdown', description, url, images: [OG_IMAGE], siteName: 'William Langdown', locale: 'en_GB', type: 'website' },
  ...(DRAFT && { robots: { index: false, follow: true } }),
}

const Confirm = ({ children }: { children: React.ReactNode }) => (
  <strong>[To be confirmed: {children}]</strong>
)

export default function PrivacyPolicyPage() {
  return (
    <>
      <Nav />
      <main className="bg-bone">
        <div data-nav-theme="light" className={`pb-section-compact pt-6 md:pt-8 ${heroGutterClass}`}>
          <div className="mx-auto max-w-[45rem]">
            <h1 className="font-display text-page text-ink">Privacy policy</h1>
            {DRAFT && (
              <p className="mt-4 rounded-surface bg-bone-deep p-4 text-body text-ink">
                <strong className="font-semibold">Draft awaiting approval.</strong> This text has not been legally
                reviewed. Items marked &ldquo;to be confirmed&rdquo; are not yet settled.
              </p>
            )}
            <div className="article-body mt-8">
              <p>
                This policy explains what personal information is collected through williamlangdown.com, why, and who
                else handles it. Last updated 29 November 2026.
              </p>

              <h2 id="who">Who is responsible</h2>
              <p>
                William Langdown, an independent consultant based in Somerset, is the data controller. Contact{' '}
                <a href="mailto:hello@williamlangdown.com">hello@williamlangdown.com</a> or +44 7446 856927.
              </p>
              <p>
                <Confirm>trading name or legal entity, a postal address for correspondence, and any ICO registration number</Confirm>
              </p>

              <h2 id="collect">What is collected, and why</h2>
              <h3>Enquiries through the contact form</h3>
              <p>
                Your name, email address, business or organisation if you give it, the service you choose and your
                message. The form also records which page or link you came from. This is used to read and reply to your
                enquiry. It is sent to me as an email. The website does not keep a database of enquiries.
              </p>
              <h3>Client project briefs</h3>
              <p>
                If I ask you to complete the project brief: your name, email address and your answers about your business,
                goals, customers, website pages, branding, existing materials and technical needs. This is used to plan
                your project. It is sent to me as an email. Please do not include passwords or sensitive personal
                information.
              </p>
              <h3>Email and phone</h3>
              <p>If you email or call me directly, I receive the details you give so that I can respond.</p>
              <h3>Booking a call</h3>
              <p>
                The booking calendar on the contact page is provided by Cal.com. It loads only when you choose a button to
                book a call or open the calendar, and Cal.com then receives information about your device and connection.
                If you book, Cal.com receives your name, email address, chosen time, time zone and anything else you enter,
                and shares the booking with me so that we can meet. This is used to arrange and hold the call. Calls can
                be changed or cancelled using the links sent with the booking.
              </p>
              <p>
                <Confirm>the calendar and video services connected to Cal.com, whether Cal.com holds the data in the United States or the EU, and its data processing terms</Confirm>
              </p>
              <h3>Spam protection</h3>
              <p>
                The contact form uses Google reCAPTCHA. When you open the contact page, Google receives information about
                your device and how the page is used, to judge whether a submission is likely to be automated. A score is
                checked by the website when you send the form.
              </p>
              <h3>Technical information</h3>
              <p>
                Like most websites, the hosting service processes your IP address, browser details and the pages
                requested, to deliver the site and keep it secure. The website&rsquo;s own server logs record whether a
                form was sent and the result of the spam check.
              </p>
              <h3>Analytics and advertising measurement</h3>
              <p>
                Only if you allow them. Google Analytics shows which pages are used and whether enquiry forms work. The
                information from your enquiry, such as your name, email address and message, is not sent to analytics or
                advertising tools. Events record only the type of enquiry. Google Ads measurement records whether an
                enquiry or completed brief followed an advert.
              </p>

              <h2 id="basis">Lawful basis</h2>
              <p>These are proposed and need confirming before this policy is published.</p>
              <ArticleTable
                caption="Proposed lawful basis for each purpose"
                head={['Purpose', 'Proposed lawful basis']}
                rows={[
                  ['Replying to an enquiry', 'Legitimate interests, or steps you ask for before a contract'],
                  ['Arranging a call you book', 'Legitimate interests, or steps you ask for before a contract'],
                  ['Planning a client project', 'Performance of a contract, or steps before one'],
                  ['Spam protection, hosting and security', 'Legitimate interests'],
                  ['Analytics and advertising cookies', 'Consent'],
                  ['Records required by law, such as accounts', 'Legal obligation'],
                ]}
              />
              <p>
                <Confirm>each lawful basis above, and a legitimate interests assessment where it is relied on</Confirm>
              </p>

              <h2 id="recipients">Who else handles information</h2>
              <ArticleTable
                caption="Services that process information from this website"
                head={['Service', 'What it does']}
                rows={[
                  ['Cloudflare', 'Hosts and delivers the website, including the forms.'],
                  ['Resend', 'Sends the contact form and project brief to my inbox.'],
                  ['Google', 'Receives email sent to hello@williamlangdown.com. Provides reCAPTCHA and, if you allow them, Google Analytics and Google Ads measurement.'],
                  ['Cal.com', 'Provides the booking calendar, takes bookings and sends booking emails.'],
                  ['Sanity', 'Stores the website’s articles and case studies. The forms do not send it information.'],
                ]}
              />
              <p>
                Information may also be shared where the law requires it. I do not sell personal information.{' '}
                <Confirm>that data processing terms are in place with each provider, and any other provider used for client work, such as accounting, file storage or an email platform</Confirm>
              </p>

              <h2 id="transfers">International transfers</h2>
              <p>
                Some of these providers may process information outside the United Kingdom, including in the United
                States.{' '}
                <Confirm>the transfer safeguard each provider relies on, such as the UK extension to the EU-US Data Privacy Framework or the UK International Data Transfer Agreement or Addendum</Confirm>
              </p>

              <h2 id="retention">How long information is kept</h2>
              <p>
                <Confirm>how long enquiries, project briefs and client records are kept, and the retention settings in Resend, Google Analytics and the hosting logs</Confirm>
              </p>

              <h2 id="rights">Your rights</h2>
              <p>Under UK data protection law you can ask to:</p>
              <ul>
                <li>See the personal information held about you.</li>
                <li>Have it corrected or deleted.</li>
                <li>Restrict or object to how it is used.</li>
                <li>Receive information you provided in a portable form, where that right applies.</li>
                <li>Withdraw consent at any time, where consent is the basis.</li>
              </ul>
              <p>
                Email <a href="mailto:hello@williamlangdown.com">hello@williamlangdown.com</a>. Some rights depend on why
                the information is held.
              </p>

              <h2 id="complaints">Complaints</h2>
              <p>
                Please contact me first so I can try to put things right. You can also complain to the Information
                Commissioner&rsquo;s Office at{' '}
                <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
                  ico.org.uk/make-a-complaint
                </a>{' '}
                or on 0303 123 1113.
              </p>

              <h2 id="cookies">Cookies and browser storage</h2>
              <ArticleTable
                caption="Cookies and browser storage used by this website"
                head={['Name', 'Type', 'Purpose']}
                rows={[
                  ['wl-consent', 'Necessary', 'Stored in your browser to remember your cookie choice. You are asked again after six months.'],
                  ['reCAPTCHA storage, such as _GRECAPTCHA', 'Spam protection, contact page only', 'Set by Google to help detect automated submissions.'],
                  ['_ga and _ga_ followed by an ID', 'Analytics, only with consent', 'Set by Google Analytics to distinguish visits.'],
                  ['_gcl_au and related _gcl cookies', 'Advertising, only with consent', 'Set by Google Ads to measure whether an advert led to an enquiry.'],
                ]}
              />
              <p>
                If you open the booking calendar, Cal.com may use its own cookies or browser storage within it.{' '}
                <Confirm>what Cal.com stores inside the embedded calendar, and for how long</Confirm>
              </p>
              <p>
                Google controls how long its cookies last. <Confirm>the current durations from Google’s documentation, and whether reCAPTCHA may be treated as strictly necessary</Confirm>
              </p>
              <p>
                You can change or withdraw your choice at any time. Withdrawing removes the analytics and advertising
                cookies this website can delete and reloads the page without Google&rsquo;s tags.
              </p>
              <p>
                <CookiePreferencesButton className={`min-h-11 text-ink ${textLinkClass}`} />
              </p>

              <h2 id="changes">Changes to this policy</h2>
              <p>
                This policy will be updated when the website or the way information is handled changes. The date above
                shows the latest version. You can also <Link href="/contact">contact me</Link> with any question about it.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer system />
    </>
  )
}
