import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { ArticleTable } from '@/components/article/blocks'
import CookiePreferencesButton from '@/components/consent/CookiePreferencesButton'
import { heroGutterClass, textLinkClass } from '@/components/system/styles'
import type { Metadata } from 'next'
import { OG_IMAGE } from '@/lib/site'

/* What the website and the business do with personal information, checked
   against the code, a live network test and each provider's published terms on
   30 November 2026. Change this page whenever a form, provider, cookie or
   retention period changes, and move UPDATED. */
const UPDATED = '30 November 2026'

const url = 'https://williamlangdown.com/privacy-policy'
const description = 'How William Langdown collects and uses personal information, including cookies, retention and your rights.'

export const metadata: Metadata = {
  title: 'Privacy Policy | William Langdown',
  description,
  alternates: { canonical: url },
  openGraph: { title: 'Privacy Policy | William Langdown', description, url, images: [OG_IMAGE], siteName: 'William Langdown', locale: 'en_GB', type: 'website' },
}

const Provider = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

export default function PrivacyPolicyPage() {
  return (
    <>
      <Nav />
      <main className="bg-bone">
        <div data-nav-theme="light" className={`pb-section-compact pt-6 md:pt-8 ${heroGutterClass}`}>
          <div className="mx-auto max-w-[45rem]">
            <h1 className="font-display text-page text-ink">Privacy policy</h1>
            <div className="article-body mt-8">
              <p>
                This policy explains what personal information I collect, why I use it, who else handles it and what
                you can ask me to do with it. It covers williamlangdown.com and the work that follows from it. Last
                updated {UPDATED}.
              </p>

              <h2 id="who">Who I am</h2>
              <p>
                I am William Langdown, a UK sole trader trading under my own name and based in Somerset. I am the data
                controller for the information described here.
              </p>
              <p>
                You can contact me at <a href="mailto:hello@williamlangdown.com">hello@williamlangdown.com</a> or on{' '}
                <a href="tel:+447446856927">+44 7446 856927</a>.
              </p>

              <h2 id="collect">What I collect</h2>
              <h3>When you send an enquiry</h3>
              <p>
                Your name, email address, business or organisation if you give it, the service you choose and your
                message. The form also notes which page or link brought you to it. It reaches me as an email. The
                website does not keep its own database of enquiries. I need your name, email address, a service choice
                and a message to accept the form and reply. You can email or phone me instead.
              </p>
              <h3>When you email or phone me</h3>
              <p>The contact details you use and whatever you tell me.</p>
              <h3>When you book a call</h3>
              <p>
                Bookings are handled by Cal.com. The calendar loads when you choose to open it, including when you
                follow a button to book a call. Cal.com then receives information about your device and connection. If
                you book, it collects your name, email address, chosen time, time zone and anything else you enter, and
                shares the booking with me. Calls use Cal Video unless we arrange something else.
              </p>
              <h3>If I ask you to complete a project brief</h3>
              <p>
                Your name, email address and your answers about your business, goals, customers, website, branding,
                materials and technical needs. It reaches me as an email. Please do not include passwords or sensitive
                personal information.
              </p>
              <h3>If you become a client</h3>
              <p>
                Contact details for you and the people I work with, what we agree, the information you give me to do the
                work, and records of invoices and payments. If a project involves access to personal information you
                hold, such as details of your staff or customers, we will agree how I handle it. For that information
                you will usually remain the controller.
              </p>
              <h3>Technical information and spam protection</h3>
              <p>
                The hosting service processes your IP address, browser details and the pages you request, so that it can
                deliver and protect the website. Server logs record technical events, such as whether a form was sent
                and the result of the spam check.
              </p>
              <p>
                The enquiry form is protected by Google reCAPTCHA. It loads when you start filling in the form. Google
                then receives information about your device, connection and use of the page, and gives the website a
                score showing how likely it is that the submission is automated. A low score stops the form being sent.
                If that happens to you, please email me.
              </p>
              <h3>Analytics, only if you allow it</h3>
              <p>
                If you allow analytics, Google Analytics records information such as the pages you view, what you do on
                them (for example playing a video or sending a form), your device and browser, your approximate
                location and how you reached the website. The website does not pass the name, email address or message
                you type into my forms to Google Analytics in the events it sends. I do not use advertising cookies or
                advertising measurement on this website.
              </p>
              <h3>When I contact your business first</h3>
              <p>
                I sometimes contact businesses that have not contacted me, to introduce my services. For this I may note
                your name, job title, business, business contact details, notes about the business and where I found
                them. I get this from publicly available sources, such as business websites, public business directories
                and professional profiles. You can tell me to stop at any time and I will. I may keep just enough to
                make sure I do not contact you again.
              </p>
              <h3>Meeting recordings and notes</h3>
              <p>
                With your agreement, I may record the audio of a meeting and have it transcribed to help me write notes.
                I will ask before recording. You can say no, or ask me to stop, and we can carry on without it.
              </p>
              <h3>How I use AI tools</h3>
              <p>
                I use AI tools in my work. Apart from transcribing recordings you have agreed to, I do not put client or
                enquiry information into them.
              </p>

              <h2 id="basis">Why I use it, and my lawful basis</h2>
              <ArticleTable
                caption="What I use information for and the lawful basis for each"
                head={['What I use it for', 'Lawful basis']}
                rows={[
                  ['Reading and replying to general enquiries, and arranging introductory calls', 'Legitimate interests: responding to people who contact me about my business'],
                  ['Steps you ask me to take before agreeing a service, such as preparing a proposal, and delivering agreed services', 'Contract, where the contract is or would be with you. Where you act for a company, legitimate interests in dealing with its contacts'],
                  ['Keeping client records after the work ends, to answer questions or deal with disputes', 'Legitimate interests: keeping an accurate record of my work'],
                  ['Keeping financial records that the law requires', 'Legal obligation'],
                  ['Keeping the website secure and preventing spam', 'Legitimate interests: protecting the website, its forms and my inbox. Storing or reading information on your device also has its own rules, explained under cookies'],
                  ['Contacting businesses to introduce my services', 'Legitimate interests: finding and approaching businesses I may be able to help. Separate rules on electronic marketing also apply'],
                  ['Recording and transcribing meetings', 'Consent, which you can withdraw'],
                  ['Analytics', 'Consent'],
                ]}
              />
              <p>
                Where I rely on legitimate interests, you can object. See <a href="#rights">your rights</a>. I do not
                sell personal information.
              </p>

              <h2 id="recipients">Who else handles it</h2>
              <ArticleTable
                caption="Providers that handle personal information"
                head={['Provider', 'What it does and its role', 'Its privacy information']}
                rows={[
                  ['Cloudflare', 'Hosts, delivers and protects the website, including the forms. Acts as my processor for information passing through the website, and as a controller for some of its own purposes', <Provider key="cf" href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy policy</Provider>],
                  ['Resend', 'Sends enquiry and project brief emails to me. Acts as my processor', <Provider key="re" href="https://resend.com/legal/dpa">Resend data processing terms</Provider>],
                  ['Google: email and file storage', 'Receives and stores my email, and stores files such as invoices and client records in Google Drive. Acts as my processor', <Provider key="gw" href="https://cloud.google.com/terms/data-processing-addendum">Google data processing terms</Provider>],
                  ['Google: reCAPTCHA', 'Protects the enquiry form from spam and abuse. Acts as my processor', <Provider key="rc" href="https://cloud.google.com/terms/data-processing-addendum">Google data processing terms</Provider>],
                  ['Google: Analytics', 'Measures use of the website, with your consent. Acts as my processor', <Provider key="ga" href="https://business.safety.google/adsprocessorterms/">Google processor terms</Provider>],
                  ['Cal.com', 'Provides the booking calendar, booking emails and video calls. Acts as my processor for bookings', <Provider key="cal" href="https://cal.com/privacy">Cal.com privacy policy</Provider>],
                ]}
              />
              <p>
                I also keep my financial records in a spreadsheet, and use a transcription service for meetings you have
                agreed I may record. If you pay me, the bank or payment provider used also handles your payment details. These
                providers may use their own subcontractors. I may also share information where the law requires
                it, or with professional advisers where I need their help. The website&rsquo;s fonts, images and videos
                are delivered from this website, with no separate video hosting service.
              </p>

              <h2 id="transfers">Transfers outside the UK</h2>
              <p>
                Some providers process information outside the United Kingdom, including in the United States. These are
                the safeguards each one describes:
              </p>
              <ArticleTable
                caption="Where providers process information and the safeguards they describe"
                head={['Provider', 'Where', 'Safeguards described']}
                rows={[
                  ['Cloudflare', 'Mainly the United States and the European Economic Area, using a global network', 'Certified under the EU-US Data Privacy Framework and its UK Extension, with standard contractual clauses as a fallback'],
                  ['Resend', 'Stores data in the United States', 'Its data processing terms include standard contractual clauses with the UK Addendum. It also states that it complies with the Data Privacy Framework and its UK Extension'],
                  ['Cal.com', 'Mainly the United States. Some of its subcontractors operate elsewhere', 'Certified under the Data Privacy Framework and its UK Extension. Where that does not cover a transfer, standard contractual clauses with the UK Addendum'],
                  ['Google', 'Countries where Google or its subcontractors have facilities', 'Google states that Google LLC is certified under the Data Privacy Framework and complies with its UK Extension. Its data processing terms also provide for standard contractual clauses'],
                ]}
              />
              <p>You can ask me for more information about the safeguards for your information.</p>

              <h2 id="retention">How long information is kept</h2>
              <ArticleTable
                caption="How long information is kept"
                head={['Information', 'How long']}
                rows={[
                  ['Enquiries, bookings and project briefs that do not lead to work, or become inactive', 'Up to 12 months'],
                  ['Details of businesses I have contacted first, where nothing comes of it', 'Up to 12 months after the last contact. A minimal do not contact record is kept for as long as needed to respect your wishes'],
                  ['Meeting audio recordings', 'Deleted once I have checked the notes, and within 30 days. Notes are kept as part of the related enquiry or client record'],
                  ['Relevant client and financial records', 'Generally six years from the end of the tax year they relate to, or longer where the law requires it'],
                  ['Copies of form emails held by Resend', '30 days on its Free, Pro and Scale plans, under its published terms'],
                  ['Website server logs I can view in Cloudflare', 'Up to 7 days. Cloudflare may keep other information under its own policy'],
                  ['Google Analytics data about individual visits', 'No longer than 14 months. Summary reports can be kept longer'],
                ]}
              />
              <p>
                Providers may take additional time to remove deleted information from their backups and systems, under
                their own terms. Cookie durations are listed below.
              </p>

              <h2 id="cookies">Cookies and browser storage</h2>
              <p>
                Cookies and browser storage keep small amounts of information on your device. Analytics is off unless you
                allow it, and the Google Analytics tag is not loaded before then. Two other
                features use storage when you choose to use them: the enquiry form&rsquo;s spam protection and the
                booking calendar. I treat these as needed to provide the feature you have asked for.
              </p>
              <ArticleTable
                caption="Cookies and browser storage used by this website and its features"
                head={['Name', 'When it is used', 'Purpose', 'How long']}
                rows={[
                  ['wl-consent', 'After you make a cookie choice', 'Remembers your choice', 'You are asked again after six months. It stays until replaced or cleared'],
                  ['_GRECAPTCHA (cookie) and rc:: items (storage) on google.com; _grecaptcha (storage) on this website', 'When you start filling in the enquiry form', 'Spam and abuse protection', 'The cookie lasted 180 days when tested. Storage items can remain until cleared'],
                  ['__cf_bm, on cal.com', 'When you open the booking calendar', 'Helps protect the calendar service from automated traffic', 'Short term: under a day when tested'],
                  ['_ga and _ga_ followed by an ID', 'Only if you allow analytics', 'Tells visits apart', 'Up to 2 years. Some browsers shorten this'],
                ]}
              />
              <p>
                Cal.com and Google may use other storage on their own websites, under their own policies. This list reflects my testing and their published information.
              </p>
              <p>
                You can change or withdraw your choice at any time. Withdrawing removes the analytics cookies that this
                website is able to delete, then reloads the page. You can also clear
                cookies and site data in your browser.
              </p>
              <p>
                <CookiePreferencesButton className={`min-h-11 text-ink ${textLinkClass}`} />
              </p>

              <h2 id="rights">Your rights</h2>
              <p>Under UK data protection law, you can ask me to:</p>
              <ul>
                <li>Tell you how your information is used and give you a copy.</li>
                <li>Correct information that is wrong or incomplete.</li>
                <li>Delete your information.</li>
                <li>Restrict how it is used.</li>
                <li>Give information you provided to you or another organisation in a portable form.</li>
                <li>Stop using it, where I rely on legitimate interests. You can always object to direct marketing.</li>
              </ul>
              <p>
                Where I rely on consent, you can withdraw it at any time. This does not affect what happened before. You
                also have rights about significant decisions made solely by automated means. The spam check only affects
                whether the form sends, and you can always email me instead.
              </p>
              <p>
                Email <a href="mailto:hello@williamlangdown.com">hello@williamlangdown.com</a> to use any of these
                rights. There is usually no charge, and I will normally respond within one month. Some rights apply only
                in certain circumstances. If I cannot do what you ask, I will explain why. I may need to check your
                identity first.
              </p>

              <h2 id="complaints">Complaints</h2>
              <p>
                If you are unhappy with how I have used your information, email{' '}
                <a href="mailto:hello@williamlangdown.com?subject=Data%20protection%20complaint">
                  hello@williamlangdown.com
                </a>{' '}
                with the subject &ldquo;Data protection complaint&rdquo;, or contact me another way. I will acknowledge
                your complaint within 30 days, look into it without unnecessary delay, keep you updated and tell you the
                outcome.
              </p>
              <p>
                You can also complain to the Information Commissioner&rsquo;s Office (ICO), the UK regulator, at{' '}
                <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
                  ico.org.uk/make-a-complaint
                </a>{' '}
                or on 0303 123 1113. I would appreciate the chance to put things right first.
              </p>

              <h2 id="changes">Changes to this policy</h2>
              <p>
                I will update this policy when the website or the way I handle information changes. The date near the top
                shows the latest version. You can <Link href="/contact">contact me</Link> with any question about it.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer system />
    </>
  )
}
