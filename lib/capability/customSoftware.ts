import { AppWindow, ClipboardCheck, Files, LayoutDashboard, ListTodo, PanelsTopLeft, Puzzle, Sheet, TableProperties, UsersRound } from 'lucide-react'
import type { CapabilityContent } from '@/lib/capability/types'
import { ARTICLES, RELATED } from '@/lib/capability/related'
import { contactHref } from '@/lib/site'
import { IMPLEMENTATION_FROM, formatPrice } from '@/lib/servicePricing'

export const customSoftware: CapabilityContent = {
  key: 'customSoftware',
  path: '/services/custom-software',
  title: 'Custom software and internal tools',
  intro: 'Develop software around the way your business operates when spreadsheets and existing products no longer meet your requirements.',
  cta: 'Discuss your requirements',
  enquiryHref: contactHref('custom-software'),
  topic: 'custom-software',
  sections: [
    {
      id: 'problems',
      type: 'cards',
      heading: 'When existing tools stop fitting',
      intro: 'Custom development is only worth recommending where existing products cannot adequately meet your requirements.',
      items: [
        { Icon: Sheet, name: 'Outgrown spreadsheets', body: 'A spreadsheet that several people depend on has become slow, fragile or easy to break.' },
        { Icon: Puzzle, name: 'Software that does not fit', body: 'Your current product forces awkward workarounds for the way your business actually works.' },
        { Icon: Files, name: 'Information spread across documents', body: 'The details of one job or customer are split between several files, inboxes and message threads.' },
        { Icon: ListTodo, name: 'Processes that are hard to manage', body: 'It is difficult to see who is responsible, what has been done and what happens next.' },
      ],
    },
    {
      id: 'example',
      type: 'comparison',
      heading: 'What could an internal tool look like?',
      intro: 'A service business manages job requests, responsibilities and progress.',
      before: {
        heading: 'The current process',
        items: [
          'Jobs are tracked across several spreadsheets',
          'Updates are shared in message threads',
          'People check with each other to find out who is doing what',
        ],
      },
      after: {
        heading: 'A possible internal tool',
        items: [
          'Job information is held in one place',
          'Staff have access appropriate to their role',
          'Responsibilities and progress are easier to track',
        ],
      },
      note: 'Illustrative example, not a client project.',
    },
    {
      id: 'capabilities',
      type: 'list',
      heading: 'What I build',
      intro: 'Focused custom software for the parts of a business that standard products handle badly.',
      note: 'I am one developer, so I build focused tools for a team, not large platforms. We start with the smallest version that solves the real problem and add to it once it has proved itself.',
      items: [
        { Icon: AppWindow, name: 'Internal business applications', body: 'Administrative systems and data entry forms shaped around how your team actually works.' },
        { Icon: LayoutDashboard, name: 'Custom dashboards and reporting', body: 'Bring the information you need to act on into one view.' },
        { Icon: ClipboardCheck, name: 'Request and approval systems', body: 'Record each request, show who needs to act and keep the history.' },
        { Icon: TableProperties, name: 'Spreadsheet replacement', body: 'Move a process that has outgrown a spreadsheet into a tool with clear rules and access.' },
        { Icon: UsersRound, name: 'Operational management tools', body: 'Keep jobs, responsibilities and progress visible to the people involved.' },
        { Icon: PanelsTopLeft, name: 'Custom interfaces for existing systems', body: 'Build a simpler screen or small customer portal on top of your software’s API, where it has a suitable one.' },
      ],
    },
    {
      id: 'options',
      type: 'principles',
      heading: 'Leave it, connect it, extend it or build it',
      intro: 'Most of a first conversation is working out which of these applies. Not every spreadsheet needs replacing.',
      items: [
        { name: 'Leave it', body: 'One or two people use it and mistakes are cheap. A spreadsheet like that is fine.' },
        { name: 'Connect it', body: 'Each system works but they do not share data. Usually cheaper than a rebuild.', link: { href: '/services/software-integrations', label: 'Software integrations' } },
        { name: 'Extend it', body: 'Your software mostly fits and supports add-ons or custom fields. Easier to support.' },
        { name: 'Build it', body: 'The process is specific to you, nothing off the shelf fits, and it happens often.', link: { href: '/services/spreadsheet-replacement', label: 'Spreadsheet replacement' } },
      ],
    },
    {
      id: 'ownership',
      type: 'technology',
      heading: 'Looking after what gets built',
      intro: 'Software has to be maintained, so these points belong in the scope from the start.',
      groups: [
        { name: 'Mainstream technology', body: 'I use mainstream technology so another developer could take the work on.', items: ['React', 'Next.js'] },
        { name: 'Accounts, access and security', body: 'Where possible the code, data and hosting sit in accounts you control. We agree who can see and change what.' },
        { name: 'Moving your data and ongoing care', body: 'We plan how existing information is moved and checked. Hosting, backups and security updates are discussed during scoping, so you know what looking after it costs before you commit.' },
      ],
      note: 'The appropriate technology depends on your requirements and the software you already use.',
    },
    {
      id: 'experience',
      type: 'experience',
      heading: 'Software I have built',
      paragraphs: [
        'For Building Ventilation Services I built a fast React front end on top of WordPress, so their team manages case studies, services and product information themselves.',
        'It is a website rather than an internal tool, but the engineering is the same: a working system, built around how the people using it work, that stays fast and maintainable.',
      ],
      stats: [
        { value: '56 to 98', label: 'Mobile PageSpeed' },
        { value: '69 to 100', label: 'Desktop PageSpeed' },
      ],
      image: { src: '/images/bvs-service-after-2.jpg', alt: 'The Building Ventilation Services website, built as a React front end on WordPress', width: 2000, height: 1147 },
      link: { href: '/case-studies/building-ventilation-services-ltd', label: 'Read the Building Ventilation Services case study' },
    },
    {
      id: 'pricing',
      type: 'pricing',
      heading: 'What a custom tool costs',
      paragraphs: [`Projects start from ${formatPrice(IMPLEMENTATION_FROM)}. Prices can be a lot higher depending on the scope, because I want to put in the hours to make sure what I build works well and is as safe to use as possible. The price is agreed in writing after we settle what the first version does.`],
      lead: 'The price depends on things such as:',
      items: ['What the first version has to do', 'Who needs access, and what each person can do', 'Existing information that has to be moved', 'Connections to other software', 'Testing, handover and security needs'],
      link: { href: '/services/technology-implementation', label: 'How implementation is priced' },
    },
  ],
  faqs: [
    {
      q: 'When should a business replace spreadsheets with custom software?',
      a: 'When several people depend on it, mistakes are costly, the process is specific to you and no existing product fits. If one or two people use it and errors are cheap, keeping the spreadsheet is fine.',
      link: { href: `/blog/${ARTICLES.spreadsheets}`, label: 'When to replace spreadsheets with custom software' },
    },
    {
      q: 'Is custom software more expensive than existing products?',
      a: 'Building usually costs more at the start than subscribing to an existing product, and it needs looking after. If an existing product meets your requirements, it is often the sensible choice.',
    },
    {
      q: 'Can custom software connect to our existing systems?',
      a: 'It can where those systems provide a suitable way to connect. It depends on their APIs, permissions, licensing and technical limits.',
    },
    {
      q: 'Who owns the software?',
      a: 'Ownership terms should be settled before work begins. I use mainstream technology so another developer could take it on, and where possible the code, data and hosting sit in accounts you control.',
    },
    {
      q: 'What happens after the software is delivered?',
      a: 'Hosting, backups and security updates are discussed during scoping, so you know what looking after the tool involves and costs before you commit.',
    },
    {
      q: 'Can an internal tool be developed incrementally?',
      a: 'Yes. We start with the smallest version that solves the real problem and add to it once it has proved itself.',
    },
  ],
  articles: [ARTICLES.spreadsheets, ARTICLES.replacementCost],
  related: [RELATED.integrations, RELATED.workflow],
  closing: {
    heading: 'Has a process outgrown your tools?',
    body: 'Tell me what the tool would do and who would use it, and I will say whether building, extending or connecting is the sensible route.',
  },
  meta: {
    title: 'Custom Software and Internal Tools | William Langdown',
    description: 'Bespoke internal tools, dashboards and apps for UK organisations that off-the-shelf software does not suit. Developer based in Somerset.',
    schemaName: 'Custom software and internal tools',
    serviceType: 'Custom software development',
  },
}
