import { ClipboardCheck, Copy, DatabaseBackup, Eye, FileSearch, GraduationCap, ListChecks, LockKeyhole, PlayCircle, Search, Signpost, Users } from 'lucide-react'
import type { CapabilityContent } from '@/lib/capability/types'
import { ARTICLES, RELATED } from '@/lib/capability/related'
import { IMPLEMENTATION_FROM, currentPrice, formatPrice, introOffers } from '@/lib/servicePricing'
import { contactHref } from '@/lib/site'

const consultation = formatPrice(currentPrice(introOffers.consultation))
const review = formatPrice(currentPrice(introOffers.systemsReview))
const implementation = formatPrice(IMPLEMENTATION_FROM)

/* A problem-led way into the three existing offers. It is not a fourth service
   and has no price of its own. */
export const spreadsheetReplacement: CapabilityContent = {
  key: 'spreadsheetReplacement',
  path: '/services/spreadsheet-replacement',
  title: 'Has your business outgrown spreadsheets?',
  intro: 'I look at how the work is really done, then help you decide whether to improve the spreadsheet, connect or automate it, move to existing software or build something.',
  cta: 'Send a message',
  enquiryHref: contactHref('spreadsheet-replacement'),
  topic: 'spreadsheet-replacement',
  sections: [
    {
      id: 'signs',
      type: 'cards',
      heading: 'Signs the process needs a closer look',
      intro: 'A spreadsheet is a good tool. These are signs that the way your business relies on it may have changed.',
      items: [
        { Icon: Copy, name: 'More than one version of the truth', body: 'There are several copies, duplicate records or changes that overwrite each other.' },
        { Icon: ListChecks, name: 'Work that is chased by hand', body: 'People copy details, send reminders and ask each other for updates so that nothing is missed.' },
        { Icon: Eye, name: 'Simple questions take too long', body: 'Finding what is open, overdue or waiting means checking several files and inboxes.' },
        { Icon: LockKeyhole, name: 'Access and accountability matter', body: 'Some people should not see everything, or you need to know who changed what.' },
      ],
    },
    {
      id: 'cleaning',
      type: 'comparison',
      heading: 'Arranging cover in a cleaning company',
      intro: 'A cleaner calls in sick and a supervisor has to find a replacement.',
      before: {
        heading: 'How it might work now',
        items: [
          'The absence arrives by text, phone or group chat',
          'Two people may start arranging the same cover',
          'The schedule is updated when someone has time',
        ],
      },
      after: {
        heading: 'What a better process might look like',
        items: [
          'One route for reporting, with a named person responsible',
          'Cover shows as needed, asked, accepted or attended',
          'An unconfirmed visit is flagged by an agreed time',
        ],
      },
      note: 'Illustrative example, not a client project. It may be possible without new software.',
    },
    {
      id: 'investigate',
      type: 'stages',
      heading: 'How I investigate',
      intro: 'The aim is to understand the work before deciding anything about technology.',
      items: [
        { Icon: Users, name: 'Talk to the people involved', body: 'Those who enter, rely on and fix the information often know different things.' },
        { Icon: Search, name: 'Follow real examples', body: 'We trace recent cases, including the awkward ones, from start to finish.' },
        { Icon: FileSearch, name: 'Check what you already have', body: 'Current software may include features or connections that are not being used.' },
        { Icon: Signpost, name: 'Agree what is really wrong', body: 'We separate problems with the file from problems with the process or communication.' },
      ],
    },
    {
      id: 'options',
      type: 'principles',
      heading: 'Is the spreadsheet really the problem?',
      intro: 'Sometimes the answer is a clearer process. The right option is the simplest one that deals with the actual problem.',
      items: [
        { name: 'Improve it', body: 'Tidier structure, one shared copy, checks and clear ownership.', link: { href: `/blog/${ARTICLES.spreadsheets}`, label: 'When a spreadsheet is enough' } },
        { name: 'Connect or automate', body: 'Keep what works and remove copying, reminders or repeated reporting.', link: { href: '/services/workflow-automation', label: 'Workflow automation' } },
        { name: 'Use existing software', body: 'A suitable product may already do the job. Test it with your own examples first.', link: { href: `/blog/${ARTICLES.automateOrReplace}`, label: 'How to choose an approach' } },
        { name: 'Build something', body: 'Worth investigating only where products fall short and the need justifies owning software.', link: { href: '/services/custom-software', label: 'Custom software and internal tools' } },
      ],
    },
    {
      id: 'property',
      type: 'comparison',
      heading: 'Tracking repairs in a lettings agency',
      intro: 'A landlord asks for an update on a repair reported last week.',
      before: {
        heading: 'How it might work now',
        items: [
          'Reports arrive by phone, email and message',
          'The spreadsheet shows only “contractor contacted”',
          'Someone searches several inboxes to find out what happened',
        ],
      },
      after: {
        heading: 'What a better process might look like',
        items: [
          'Every report reaches one record promptly',
          'Each open repair has an owner, next action and date',
          'Messages and notes can be found from the repair',
        ],
      },
      note: 'Illustrative example, not a client project. Property software you already have may be able to do this.',
    },
    {
      id: 'introduce',
      type: 'list',
      heading: 'Moving your data and introducing the change',
      intro: 'A better tool only helps if the information arrives intact and people use it.',
      note: 'We plan any changes around your working day and discuss likely disruption beforehand.',
      items: [
        { Icon: DatabaseBackup, name: 'Clean and move the data', body: 'Agree what to move, correct duplicates and gaps, test with a sample and keep a copy of the original.' },
        { Icon: PlayCircle, name: 'Start small and compare', body: 'Where practical, try one team or process first and compare results before relying on the new way.' },
        { Icon: ClipboardCheck, name: 'Plan the switch and a way back', body: 'Agree when the new record becomes the correct one and what happens if something goes wrong.' },
        { Icon: GraduationCap, name: 'Hand over properly', body: 'Provide handover guidance so your team knows how to use and look after what changes. Ongoing support is only included if we agree it.' },
      ],
    },
    {
      id: 'start',
      type: 'pricing',
      heading: 'How to begin',
      paragraphs: [
        'Start with a free 20-minute call. You don’t need to know which software or solution you need.',
        `If you want to go further, there is no separate spreadsheet package. A technology consultation (${consultation}) answers a focused question. A business systems review (${review}) investigates one system or workflow. Implementation starts from ${implementation} and is scoped individually. You can start with whichever fits, and none requires another.`,
      ],
      lead: 'It helps if you can tell me:',
      items: [
        'What the spreadsheet is used for',
        'Who relies on it',
        'What goes wrong, and how often',
        'What other software is involved',
        'What you would like to be different',
      ],
      link: { href: '/services/technology-implementation', label: 'How implementation is priced' },
    },
  ],
  faqs: [
    {
      q: 'How much does it cost to replace a spreadsheet?',
      a: `It depends on what needs to change, and sometimes little needs building. My implementation projects start from ${implementation}. Prices can be a lot higher depending on the scope, because I want to put in the hours to make sure what I build works well and is as safe to use as possible. Software subscriptions are separate.`,
      link: { href: `/blog/${ARTICLES.replacementCost}`, label: 'What affects the cost' },
    },
    { q: 'Do I need custom software?', a: 'Not necessarily. A clearer spreadsheet, a connection, some automation or an existing product may be more suitable. I check those first.' },
    { q: 'Can we keep the software we already use?', a: 'Where practical. I look at improving and connecting existing systems before recommending replacements. What is possible depends on what each product allows.' },
    { q: 'Will it disrupt my business?', a: 'We plan any changes around your working day and discuss likely disruption beforehand.' },
    { q: 'What happens to the data in our spreadsheets?', a: 'We agree what needs moving, tidy it, test with a sample and check the results before relying on the new system. You should keep a copy of the original.' },
    { q: 'How long does it take?', a: 'It depends on the project. We agree timing before work starts. A business systems review report is usually ready within 10 working days of receiving what I need, and we confirm timing first.' },
    { q: 'Have you replaced spreadsheets for clients before?', a: 'I have not published a spreadsheet replacement case study. The examples on this page are illustrations. My published client work is website and digital design and development.' },
  ],
  articles: [ARTICLES.spreadsheets, ARTICLES.automateOrReplace, ARTICLES.replacementCost],
  related: [RELATED.software, RELATED.workflow],
  closing: {
    heading: 'Which spreadsheet is causing trouble?',
    body: 'Tell me what it is used for and where it lets you down. We can talk through the next step.',
  },
  meta: {
    title: 'Spreadsheet Replacement Consultant | William Langdown',
    description: 'Outgrown a business spreadsheet? Independent help to decide whether to improve it, automate it, move to existing software or build something.',
    schemaName: 'Spreadsheet replacement',
    serviceType: 'Business technology consultancy',
    image: { url: '/images/hero-spreadsheet-replacement.webp', width: 1672, height: 941, alt: 'Layered navy, bone and terracotta paper with fine spreadsheet grids' },
  },
}
