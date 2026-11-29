import { ArrowLeftRight, Building2, CloudCog, Contact, Copy, Globe, PlugZap, Users, Unplug } from 'lucide-react'
import type { CapabilityContent } from '@/lib/capability/types'
import { ARTICLES, RELATED } from '@/lib/capability/related'
import { contactHref } from '@/lib/site'
import { IMPLEMENTATION_FROM, formatPrice } from '@/lib/servicePricing'

export const softwareIntegrations: CapabilityContent = {
  key: 'softwareIntegrations',
  path: '/services/software-integrations',
  title: 'Software integrations for businesses',
  intro: 'Connect the software your business already uses so information can move between systems without unnecessary manual work.',
  cta: 'Discuss your requirements',
  enquiryHref: contactHref('software-integrations'),
  topic: 'software-integrations',
  sections: [
    {
      id: 'problems',
      type: 'cards',
      heading: 'Where disconnected software causes problems',
      intro: 'Each copy is a chance for a typo or a missed update, and the systems slowly stop agreeing.',
      items: [
        { Icon: Unplug, name: 'Information held in disconnected systems', body: 'Details sit in separate tools, so nobody sees the whole picture without checking several places.' },
        { Icon: Copy, name: 'Repeated data entry', body: 'A website enquiry is typed into the CRM again, or an approved quote is retyped into the invoicing tool.' },
        { Icon: Contact, name: 'Inconsistent customer records', body: 'The same customer appears with different details in different systems, and it is unclear which is right.' },
        { Icon: Users, name: 'Manual transfers between departments', body: 'Orders or job details are exported from one system and imported into another by hand.' },
      ],
    },
    {
      id: 'example',
      type: 'comparison',
      heading: 'What could an integration look like?',
      intro: 'A business receives an enquiry through its website.',
      before: {
        heading: 'The current process',
        items: [
          'Someone creates the CRM record by hand',
          'The operations team is informed separately',
          'The two can easily fall out of step',
        ],
      },
      after: {
        heading: 'A possible improved process',
        items: [
          'The relevant information is transferred into the CRM',
          'The appropriate records are updated',
          'The operations team is notified',
        ],
      },
      note: 'Illustrative example, not a client project.',
    },
    {
      id: 'capabilities',
      type: 'list',
      heading: 'What I can connect',
      intro: 'So a customer, order or invoice entered in one place appears correctly in the others.',
      note: 'Not every product can be integrated. Feasibility depends on the APIs available, permissions, licensing and technical constraints of each one.',
      items: [
        { Icon: Contact, name: 'CRM integrations', body: 'Keep customer and sales records current without typing them in again.' },
        { Icon: Globe, name: 'Website and enquiry integrations', body: 'Send enquiries, bookings or orders from your website to the systems that act on them.' },
        { Icon: CloudCog, name: 'Microsoft 365 and Google Workspace integrations', body: 'Link email, calendars, documents and spreadsheets with the rest of your process.' },
        { Icon: Building2, name: 'Operational and administrative software', body: 'Connect the tools used for jobs, stock, accounts and administration.' },
        { Icon: PlugZap, name: 'API integrations', body: 'Where no suitable connector exists, build a connection using the interface the software provides.' },
        { Icon: ArrowLeftRight, name: 'Data synchronisation and transfer', body: 'Keep records in step on an ongoing basis, or move information from one system to another.' },
      ],
    },
    {
      id: 'connections',
      type: 'pairs',
      heading: 'Typical connections',
      intro: 'Common pairings, described by type of software. They illustrate the work and are not completed client projects.',
      pairs: [
        ['Website form', 'CRM'],
        ['Approved quote', 'Invoice'],
        ['Online payment', 'Booking and calendar'],
        ['Shop orders', 'Stock and dispatch'],
        ['CRM', 'Email marketing list'],
        ['Timesheets', 'Project record'],
      ],
    },
    {
      id: 'methods',
      type: 'technology',
      heading: 'Three ways to connect two systems',
      intro: 'I recommend the simplest one that will be reliable for your volume.',
      groups: [
        { name: 'A built-in connector', body: 'Many tools already link to each other. When one does the job, it is the cheapest to keep running.' },
        { name: 'An automation platform', body: 'Hosted tools pass data between apps with little code. They suit simple flows, though cost grows with volume.' },
        { name: 'Custom code against an API', body: 'When the rules are involved, a small purpose-written service controls how data is matched, checked and retried.' },
      ],
      note: 'You will not necessarily need to replace your existing software. I work independently and I am not an official partner of any software vendor.',
    },
    {
      id: 'dependable',
      type: 'principles',
      heading: 'What keeps an integration dependable',
      intro: 'Moving data is the simple part. The effort goes into agreeing which system leads, avoiding duplicates and handling the awkward record.',
      items: [
        { name: 'Details are checked', body: 'Missing or odd values are held for a person.' },
        { name: 'Records are matched first', body: 'New information is compared with existing records, so a duplicate is not created.' },
        { name: 'Rejections are not lost', body: 'A rejected record is retried, then a named person is alerted with the record and the reason.' },
        { name: 'Responsibility is agreed', body: 'Who looks after the integration is agreed before the project begins.' },
      ],
    },
    {
      id: 'experience',
      type: 'experience',
      heading: 'Technical background',
      paragraphs: [
        'My background is in software development, including working with APIs and building websites and applications that exchange data with other systems. I have not published an integration case study yet.',
        'If I have not used a product before, I will say so and read its documentation before I quote.',
      ],
      link: { href: '/case-studies/building-ventilation-services-ltd', label: 'Read the Building Ventilation Services case study' },
    },
  ],
  faqs: [
    {
      q: 'Can you connect the software we already use?',
      a: 'Often, but not always. It depends on each product’s APIs, permissions, licensing and technical limits. Tell me what you use and where information is re-entered, and I will say what is realistic.',
    },
    {
      q: 'What happens if our software has no API?',
      a: 'There may be a built-in connector, or a way to export and import files. Sometimes there is no reliable route, and I will tell you if so rather than build something fragile.',
    },
    {
      q: 'How is information kept consistent between systems?',
      a: 'We agree which system leads for each piece of information. New details are checked and matched against existing records, and anything missing or unusual is held for a person.',
    },
    {
      q: 'Will integrations affect existing software subscriptions?',
      a: 'They can. Some products only allow API access or connectors on certain plans, and automation platforms have their own charges. This is worth checking before work starts. Subscriptions are paid to their suppliers.',
    },
    {
      q: 'How are integrations monitored and maintained?',
      a: 'A failed or rejected record is retried, then a named person is alerted with the record and the reason. Who looks after the integration afterwards is agreed before the project begins.',
    },
    {
      q: 'How much does an integration cost?',
      a: `Integrations are scoped individually and priced with automation projects, which typically start from ${formatPrice(IMPLEMENTATION_FROM)}. The aim is fewer manual copies and fewer mismatches.`,
      link: { href: '/services/technology-implementation', label: 'How implementation is priced' },
    },
  ],
  articles: [ARTICLES.spreadsheets, ARTICLES.cost],
  related: [RELATED.workflow, RELATED.software],
  closing: {
    heading: 'Which systems need to share information?',
    body: 'Tell me what you use and where information gets re-entered, and I will say what is realistic.',
  },
  meta: {
    title: 'Software Integration Consultant UK | William Langdown',
    description: 'Connect your business software to keep records in step and cut duplicate entry, with validation and error handling. Based in Somerset.',
    schemaName: 'Software integrations',
    serviceType: 'Software integration',
  },
}
