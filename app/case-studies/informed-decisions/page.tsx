import CaseStudyLayout, { Delivered } from '@/components/case-study/CaseStudyLayout'
import { CaseSection, Panel, Prose, RuledList, Statement, caseSplitClass } from '@/components/case-study/blocks'
import FeatureHeading from '@/components/system/FeatureHeading'
import { readableBodyClass } from '@/components/system/styles'
import { BookOpen, FileText, ListChecks, Route, ShieldCheck, Wallet } from 'lucide-react'
import { ServiceMap } from '@/components/case-study/EmailDiagrams'
import { MESSAGE_HREF } from '@/lib/booking'
import type { Metadata } from 'next'

const url = 'https://williamlangdown.com/case-studies/informed-decisions'
const title = 'Informed Decisions Case Study | William Langdown'
const description =
  'Untangling a small organisation’s business email across Microsoft 365, Fasthosts and Resend: rejected emails, spam and missing website enquiries resolved.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: 'William Langdown',
    locale: 'en_GB',
    type: 'article',
    images: [{ url: '/images/informed-decisions-email-map.png', width: 1536, height: 1024 }],
  },
  twitter: { card: 'summary_large_image', title, description },
}

export default function InformedDecisionsCaseStudy() {
  return (
    <CaseStudyLayout
      slug="informed-decisions"
      client="Informed Decisions"
      subtitle="Untangling a fragmented business email infrastructure."
      description="Technical investigation, infrastructure remediation and IT consultancy for a small organisation whose email problems had outlasted help from developers and Microsoft support."
      hero={<ServiceMap />}
      overview={{
        client: 'Informed Decisions, a small organisation run by its founders.',
        objectives: [
          'Stop business email being rejected or marked as spam.',
          'Make sure website enquiries reach the shared inbox.',
          'Give the founders a simpler setup they understand.',
        ],
        scope: 'Investigation of DNS, mailboxes, email authentication and Outlook, reconfiguration, and handover documentation.',
        services: ['Technical investigation', 'Infrastructure remediation', 'IT consultancy'],
        year: '2026',
      }}
      relatedProjects={false}
      closing={{
        heading: 'Experiencing something like this?',
        body: 'If your email or other business technology is not working as it should, book a free 20-minute call. Tell me what is happening and I will say whether I can help.',
        links: [
          { label: 'Send a message', href: MESSAGE_HREF },
          { label: 'Technology consultancy and support', href: '/services/technology-support' },
        ],
      }}
      related={[
        { href: '/services/technology-support', label: 'technology consultancy and support' },
        { href: '/services/business-systems-review', label: 'business systems review' },
      ]}
      outcome={
        <Delivered
          items={[
            {
              title: 'Email arriving where it should',
              body: 'Incoming email delivery verified across all three active business addresses, and website enquiries delivered to the shared inbox without bypassing spam protection.',
            },
            {
              title: 'One home for active email',
              body: 'Active email infrastructure centralised within Microsoft 365. Redundant hosting identified for future cancellation, with historical email retained for data recovery.',
            },
            { title: 'A simpler everyday setup', body: 'A simpler everyday email setup and clear guidance for the founders.' },
            { title: 'Documentation for future support', body: 'Comprehensive documentation for future technical support.' },
          ]}
        />
      }
    >
      <CaseSection id="challenge" heading="The challenge">
        <div className={caseSplitClass}>
          <Prose>
            <p>
              Informed Decisions approached me following ongoing issues with their business email infrastructure. Despite previously seeking assistance from
              developers and Microsoft support, several problems remained unresolved.
            </p>
            <p>The founders were experiencing:</p>
          </Prose>
          <div>
            <RuledList
              items={['Rejected emails', 'Correspondence being marked as spam', 'Missing website enquiries', 'Difficulties accessing their shared mailbox']}
            />
            <Statement className="mt-6">
              What initially appeared to be a simple Microsoft 365 configuration issue developed into a wider investigation involving multiple service
              providers.
            </Statement>
          </div>
        </div>
      </CaseSection>

      <CaseSection id="infrastructure" heading="Understanding the infrastructure" surface="tint">
        <div className={caseSplitClass}>
          <Prose>
            <p>
              The business had purchased additional email hosting through Fasthosts alongside its existing Microsoft 365 subscriptions. Its website also relied
              on Resend to deliver enquiries and automated confirmations.
            </p>
            <p>
              Although each service had its own purpose, their configurations were not working together correctly. Public DNS records directed incoming
              correspondence to Fasthosts, two independent support mailboxes existed under the same address, and the authentication records did not reflect the
              services sending business email.
            </p>
          </Prose>
          <RuledList
            items={[
              { title: 'Microsoft 365', body: 'Individual work mailboxes and a shared support mailbox.' },
              { title: 'Fasthosts', body: 'The domain and DNS records, plus separate email hosting with its own support mailbox.' },
              { title: 'Resend', body: 'Website enquiries and automated confirmations.' },
            ]}
          />
        </div>

        <Panel>
          <Statement>
            The difficulty was establishing which services were responsible for each part of email, and identifying where those processes were failing.
          </Statement>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {['Receiving', 'Sending', 'Authenticating', 'Displaying'].map((job) => (
              <li key={job} className="border-t-2 border-terracotta pt-3 text-panel-title font-semibold text-ink">
                {job}
              </li>
            ))}
          </ul>
        </Panel>
      </CaseSection>

      <CaseSection
        id="investigation"
        heading="Technical investigation"
        intro="Rather than making speculative configuration changes, I systematically investigated each layer of the infrastructure."
        centered
      >
        <ul className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {[
            'Analysing DNS records and tracing incoming email routing.',
            'Using Exchange Online PowerShell to independently verify mailbox permissions and account configurations.',
            'Examining email headers to identify the actual servers responsible for sending correspondence.',
            'Reviewing Microsoft Exchange message traces and Resend delivery logs.',
            'Investigating SPF, DKIM and DMARC authentication failures.',
            'Identifying conflicting Microsoft 365 and Fasthosts connections within Outlook.',
            'Testing individual services and their interactions before and after configuration changes.',
          ].map((item) => (
            <li key={item} className="border-t border-ink/15 py-3 text-body text-ink">
              {item}
            </li>
          ))}
        </ul>
        <Statement className="mx-auto text-center">
          Several independent issues were contributing to the overall problem. Resolving one in isolation would not have corrected the entire system.
        </Statement>
      </CaseSection>

      <CaseSection
        id="remediation"
        heading="Infrastructure remediation"
        intro="Once the existing infrastructure was understood, I centralised active business correspondence within Microsoft 365."
        surface="tint"
        centered
      >
        <ul className="grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2">
          {[
            { Icon: Route, name: 'Email routing', body: 'Reconfigured so incoming correspondence reaches Microsoft 365, where the founders work.' },
            {
              Icon: ShieldCheck,
              name: 'Authentication records',
              body: 'Corrected, including a missing record that was causing website enquiries to be classified as potentially fraudulent.',
            },
            {
              Icon: ListChecks,
              name: 'One change at a time',
              body: 'Each change implemented and tested individually to minimise disruption and preserve access to historical data.',
            },
            { Icon: Wallet, name: 'Nothing new to buy', body: 'No additional software or subscriptions were required.' },
          ].map(({ Icon, name, body }) => (
            <li key={name} className="rounded-surface border border-navy/[0.09] bg-paper p-6">
              <FeatureHeading Icon={Icon} large>
                {name}
              </FeatureHeading>
              <p className={`mt-3 ${readableBodyClass}`}>{body}</p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="understanding" heading="Helping the business understand its technology">
        <div className={caseSplitClass}>
          <div>
            <Statement>The aim was to give the founders a clearer way to use the technology they rely on, as well as to fix it.</Statement>
            <Prose className="mt-4">
              <p>
                Alongside the technical investigation, I helped the founders understand the relationship between their individual accounts, shared mailbox and
                previous email provider.
              </p>
            </Prose>
          </div>
          <Panel className="space-y-6">
            <div>
              <FeatureHeading Icon={BookOpen} large>
                An everyday email guide
              </FeatureHeading>
              <p className={`mt-3 ${readableBodyClass}`}>A short, plain guide to using their accounts and the shared mailbox day to day.</p>
            </div>
            <div className="border-t border-ink/10 pt-6">
              <FeatureHeading Icon={FileText} large>
                A detailed technical handover
              </FeatureHeading>
              <p className={`mt-3 ${readableBodyClass}`}>
                The original infrastructure, the issues identified, the changes made and the remaining considerations, documented for future support.
              </p>
            </div>
          </Panel>
        </div>
      </CaseSection>
    </CaseStudyLayout>
  )
}
