import { Compass, Eye, LayoutList, Megaphone, MessagesSquare, MousePointerClick, Navigation, Route, Send, ShieldCheck, ListChecks, Smartphone, Video } from 'lucide-react'
import type { CommercialService } from '@/lib/commercial/types'
import { UX_AUDIT_PRICE, formatPrice } from '@/lib/servicePricing'

const price = formatPrice(UX_AUDIT_PRICE)
const enquiry = '/contact?service=website-audit'

/* Deliverables and terms are those the audit has always had. */
export const websiteAudit: CommercialService = {
  key: 'websiteAudit',
  path: '/website-audit',
  title: 'UX & Conversion Audit',
  intro:
    'I’ll review how well your website explains what you do, earns trust and helps visitors get in touch, and tell you what I’d change and what I’d leave alone.',
  cta: 'Request an audit',
  enquiryHref: enquiry,
  pricing: { label: 'Fixed price', price, details: ['Recorded review of about 15 minutes and written recommendations'], introductory: false },
  deliverables: ['Recorded walkthrough of your website', 'Short written list of recommendations', 'What I think you should prioritise first'],
  engagement: ['Sending an enquiry does not take payment.', 'Include your website address in your message.'],
  sections: [
    {
      id: 'when',
      type: 'cards',
      heading: 'When your website is not doing its job',
      intro: 'Suited to any business that has a website and wants an outside view before changing anything.',
      items: [
        { Icon: Compass, name: 'It is not supporting your objectives', body: 'The website does not do what the business now needs it to do, and it is not obvious why.' },
        { Icon: Megaphone, name: 'The message is unclear', body: 'Visitors may not understand what you do or why they should choose you.' },
        { Icon: Route, name: 'People do not get in touch', body: 'Visitors arrive but hesitate or give up somewhere between arriving and enquiring.' },
        { Icon: Smartphone, name: 'It is awkward to use', body: 'Finding information or taking the next step is harder than it should be, especially on a phone.' },
      ],
    },
    {
      id: 'examine',
      type: 'deliverables',
      heading: 'What I look at',
      intro: 'A general review of the website as a visitor experiences it.',
      items: [
        { Icon: Navigation, name: 'Usability and navigation', body: 'Whether people can find what they need quickly, on a phone as well as on a desktop.' },
        { Icon: MessagesSquare, name: 'Clarity of messaging', body: 'Whether the site explains what you do and why someone should choose you.' },
        { Icon: Eye, name: 'Visual hierarchy', body: 'Whether each page guides attention to what matters most.' },
        { Icon: ShieldCheck, name: 'Trust and credibility', body: 'Whether a visitor has enough reason to believe the business is established and reliable.' },
        { Icon: MousePointerClick, name: 'Calls to action', body: 'Whether it is obvious what to do next, and whether the next step is in the right place.' },
        { Icon: LayoutList, name: 'The enquiry journey', body: 'Where people hesitate or give up between arriving and getting in touch.' },
      ],
      aside: {
        heading: 'What you get',
        body: 'A recorded walkthrough of your website, about fifteen minutes long, where I explain what I found and why it matters. Alongside it, a short written list of practical recommendations, with what I think you should prioritise first. I do not promise specific increases in enquiries, because that depends on what is done with the recommendations.',
      },
    },
    {
      id: 'next',
      type: 'stages',
      heading: 'What happens next',
      items: [
        { Icon: Send, name: 'Send a request', body: 'Use the contact form and include your website address.' },
        { Icon: Video, name: 'Receive your review', body: 'A recorded walkthrough and a short written list of recommendations.' },
        { Icon: ListChecks, name: 'Decide what to do', body: 'The recommendations are yours. Make the changes yourself, pass them to whoever looks after your website or ask me to help.' },
      ],
    },
  ],
  faqs: [
    { q: 'How much does the audit cost?', a: `The UX & Conversion Audit is ${price}.` },
    { q: 'Will the audit increase my enquiries or sales?', a: 'I cannot promise that. I do not promise specific increases, because results depend on what is done with the recommendations.' },
    { q: 'Does the audit include making the changes?', a: 'No. You receive the walkthrough and recommendations. You can make the changes yourself, pass them to whoever looks after your website or ask me to help with some or all of it.' },
    { q: 'What do I need to send?', a: 'Your website address, through the contact form. It also helps to say what you want the website to achieve.' },
    { q: 'Is this the same as a business systems review?', a: 'No. The audit looks at your website as a visitor experiences it. A business systems review investigates one agreed system or workflow inside your business.' },
  ],
  related: {
    heading: 'Related help',
    items: [
      { href: '/services/web-digital', name: 'Website design and development', body: 'Redesigning or building a website around your business and the people who use it.', cta: 'Explore website design' },
      { href: '/case-studies/the-garden-tablecloth-co', name: 'The Garden Tablecloth Co.', body: 'A client project where an audit led to a redesign of an online shop.', cta: 'Read the case study' },
    ],
  },
  closing: { heading: 'Want an outside view of your website?', body: 'Send your website address and say what you would like it to do better.' },
  meta: {
    title: 'UX & Conversion Audit | William Langdown',
    description: `A review of how clearly your website communicates, builds trust and helps visitors get in touch, with a recorded walkthrough and recommendations. ${price}.`,
    serviceType: 'Website UX and conversion review',
  },
}
