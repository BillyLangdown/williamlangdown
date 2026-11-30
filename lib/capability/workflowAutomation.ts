import { Bell, ChartColumn, ClipboardCheck, Copy, FileText, FlaskConical, Inbox, ListChecks, MessagesSquare, RefreshCw, Sheet, SquarePen, BookOpen } from 'lucide-react'
import type { CapabilityContent } from '@/lib/capability/types'
import { ARTICLES, RELATED } from '@/lib/capability/related'
import { contactHref } from '@/lib/site'
import { IMPLEMENTATION_FROM, formatPrice } from '@/lib/servicePricing'

const from = formatPrice(IMPLEMENTATION_FROM)

export const workflowAutomation: CapabilityContent = {
  key: 'workflowAutomation',
  path: '/services/workflow-automation',
  title: 'Workflow automation for businesses',
  intro: 'Reduce repetitive administration and manual processes so your team can spend more time on the work that matters.',
  cta: 'Discuss your requirements',
  enquiryHref: contactHref('workflow-automation'),
  topic: 'workflow-automation',
  sections: [
    {
      id: 'problems',
      type: 'cards',
      heading: 'Where manual work builds up',
      intro: 'If one of these sounds familiar, the job is probably well defined. Plenty of tasks are not worth automating, and I will say so.',
      items: [
        { Icon: ListChecks, name: 'Repetitive administrative tasks', body: 'The same steps are carried out by hand each time, and someone rebuilds the weekly report from scratch.' },
        { Icon: Copy, name: 'Duplicate data entry', body: 'The same client details are typed into two or more systems.' },
        { Icon: MessagesSquare, name: 'Manual communication and follow-ups', body: 'Quotes go out and nobody remembers to chase them.' },
        { Icon: Sheet, name: 'Spreadsheet-heavy processes', body: 'Work is tracked by copying information between spreadsheets, and it is hard to see what is outstanding.' },
      ],
    },
    {
      id: 'example',
      type: 'comparison',
      heading: 'What could automation look like?',
      intro: 'A service business receives customer enquiries by email.',
      before: {
        heading: 'The current process',
        items: [
          'Someone reads each enquiry and copies the details into a spreadsheet',
          'Colleagues are told about it separately',
          'Follow-ups are arranged and remembered by hand',
        ],
      },
      after: {
        heading: 'A possible improved process',
        items: [
          'Enquiry details are captured automatically',
          'A customer record is created or updated',
          'The appropriate employee is notified',
          'A follow-up reminder is scheduled',
        ],
      },
      note: 'Illustrative example, not a completed client project.',
    },
    {
      id: 'capabilities',
      type: 'list',
      heading: 'What I can automate',
      intro: 'Routine work with clear rules, connected to the systems you already use.',
      note: 'The same approach can help with onboarding, documents, reporting and other repetitive tasks.',
      items: [
        { Icon: Inbox, name: 'Email and enquiry handling', body: 'Capture enquiries from forms and email, record them once and send them to the right person.' },
        { Icon: ClipboardCheck, name: 'Internal requests and approvals', body: 'Give requests one route in, show who needs to act and keep a record of each decision.' },
        { Icon: FileText, name: 'Document and information processing', body: 'Create routine documents from information you already hold, and file incoming ones consistently.' },
        { Icon: Bell, name: 'Automated notifications and reminders', body: 'Prompt colleagues and customers when something is due, overdue or ready for the next step.' },
        { Icon: RefreshCw, name: 'Data synchronisation', body: 'Keep records in step between systems so details are not typed in twice.' },
        { Icon: ChartColumn, name: 'Recurring reporting', body: 'Gather the same figures on a schedule instead of rebuilding a report by hand.' },
      ],
    },
    {
      id: 'technology',
      type: 'technology',
      heading: 'How an automation can be built',
      intro: 'The right technology depends on your process, your software and what has to keep working.',
      groups: [
        { name: 'Features in your current software', body: 'Many tools already include automation or connect to each other. When one does the job, it is usually the simplest to keep running.' },
        { name: 'Automation platforms', body: 'Hosted tools pass information between applications with little code. They suit straightforward flows, although cost can grow with volume.' },
        { name: 'APIs and custom code', body: 'When the rules are involved, a small purpose-written service controls how information is matched, checked and retried.' },
      ],
      note: 'You will not necessarily need to replace your existing software. What is possible depends on what each product allows.',
    },
    {
      id: 'oversight',
      type: 'principles',
      heading: 'Where people stay in charge',
      intro: 'Any automation can hit a service outage or odd data. It should be built so you find out.',
      items: [
        { name: 'Approval where it matters', body: 'Quotes, replies and anything with financial or legal weight wait for a person.' },
        { name: 'Failures are visible', body: 'Data is checked, faults are retried, and a named person is alerted. Every run leaves a record.' },
        { name: 'A manual fallback', body: 'It is written down, so the work carries on while a fault is fixed.' },
        { name: 'You can run it without me', body: 'It lives in accounts you control, with documentation. Ongoing care is agreed first.' },
      ],
    },
    {
      id: 'process',
      type: 'stages',
      heading: 'How an automation project works',
      items: [
        { Icon: SquarePen, name: 'Agree the workflow', body: 'What it should do, what counts as finished and what stays manual.' },
        { Icon: FileText, name: 'Written scope and price', body: 'Agreed before any work begins.' },
        { Icon: FlaskConical, name: 'Build and test', body: 'Checked against real examples, including the awkward ones.' },
        { Icon: BookOpen, name: 'Handover', body: 'Documentation on what runs where and what to do if it stops.' },
      ],
    },
    {
      id: 'experience',
      type: 'experience',
      heading: 'The experience behind it',
      paragraphs: [
        'I have not published an automation case study yet, and the workflows above are illustrations. What carries across is the engineering: I build and test software that has to keep working.',
        'For Building Ventilation Services I built a fast React site on top of WordPress, so their own team manages the content.',
      ],
      stats: [
        { value: '56 to 98', label: 'Mobile PageSpeed' },
        { value: '69 to 100', label: 'Desktop PageSpeed' },
      ],
      image: { src: '/images/bvs-service-after-2.jpg', alt: 'The Building Ventilation Services website, built as a React front end on WordPress', width: 2000, height: 1147 },
      link: { href: '/case-studies/building-ventilation-services-ltd', label: 'Read the Building Ventilation Services case study' },
    },
  ],
  faqs: [
    {
      q: 'How much does workflow automation cost?',
      a: `Automation implementations typically start from ${from}. The price moves with the number of systems, whether they offer an API, the state of the data and how much testing the process needs. Subscriptions for the tools involved are paid to their suppliers.`,
      link: { href: '/services/technology-implementation', label: 'How implementation is priced' },
    },
    {
      q: 'Which business processes are suitable for automation?',
      a: 'Good candidates happen often, follow rules you can describe and use information that is already digital. Work that is rare, changes every time or depends on judgement is often better left with a person.',
    },
    {
      q: 'Can existing software be automated?',
      a: 'Often, but it depends on the product. What is possible depends on its built-in features, available APIs, permissions, licensing and technical limits, so I check these before proposing anything.',
    },
    {
      q: 'Will automation require replacing current systems?',
      a: 'Not necessarily. I start with the software you already use. Replacing something is only worth considering where it cannot reasonably support the process.',
      link: { href: '/services/custom-software', label: 'Custom software and internal tools' },
    },
    {
      q: 'How are automated processes tested and maintained?',
      a: 'They are checked against real examples, including the awkward ones. Faults are retried and a named person is alerted, with a manual fallback written down. Who looks after the automation, and any ongoing care, is agreed first.',
    },
    {
      q: 'Do I need to know which tool I want?',
      a: 'No. Describe the process, where the time goes and the software involved. Choosing the approach is part of the work.',
    },
  ],
  articles: [ARTICLES.cost, ARTICLES.automateOrReplace, ARTICLES.spreadsheets],
  related: [RELATED.integrations, RELATED.ai],
  closing: {
    heading: 'Which process is taking up your time?',
    body: 'Describe the process and the software involved, and I will tell you whether I can help and roughly what it involves.',
  },
  meta: {
    title: 'Workflow Automation Consultant UK | William Langdown',
    description: `Workflow automation for enquiries, follow-ups, onboarding, documents and reporting, using your existing software. From ${from}.`,
    schemaName: 'Workflow automation',
    serviceType: 'Business workflow automation',
    priceFrom: IMPLEMENTATION_FROM,
  },
}
