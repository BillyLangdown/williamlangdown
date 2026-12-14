import { AppWindow, ArrowUpDown, Compass, Wrench } from 'lucide-react'
import { MINIMUM_FEE, SUPPORT_PRICING, formatPrice } from '@/lib/servicePricing'
import type { CommercialService } from './types'

const minimum = formatPrice(MINIMUM_FEE)

export const support: CommercialService = {
  key: 'support',
  path: '/services/technology-support',
  title: 'Technology Consultancy & Support',
  intro:
    'Advice and hands-on help with the technology your business uses, whether you’re weighing up a decision, setting something up, improving how it works or dealing with a problem.',
  cta: 'Tell me what you need',
  enquiryHref: '/contact?service=technology-support',
  pricing: SUPPORT_PRICING,
  deliverables: [
    'Independent advice before you choose or buy',
    'Software set up and improved around how you work',
    'Problems looked into and, where I can, fixed',
  ],
  engagement: ['The time goes wherever it’s most useful to you. More is only added if you agree it.'],
  sections: [
    {
      id: 'help',
      type: 'cards',
      heading: 'Things I can help with',
      items: [
        { Icon: Compass, name: 'Advice and choosing software', body: 'Comparing options, answering a technology question and saying when you don’t need to buy anything.' },
        { Icon: AppWindow, name: 'Setting up what you have', body: 'Configuring existing software around how you work, including Microsoft 365 and Google Workspace email, calendars, files and permissions.' },
        { Icon: ArrowUpDown, name: 'Smaller improvements', body: 'A small automation, a connection between two tools or a better way of using a feature you already pay for.' },
        { Icon: Wrench, name: 'Problems that need looking into', body: 'Errors, syncing, shared mailboxes and settings that don’t behave as you expect.' },
      ],
    },
    {
      id: 'time',
      type: 'statement',
      heading: 'How the time is used',
      paragraphs: [
        'There is no set format. Two hours might go on talking through a decision and researching it, setting something up, or investigating and fixing a fault.',
        'At the end I tell you what I did, what I found and what, if anything, is left. We can carry on, change direction or stop there.',
      ],
    },
    {
      id: 'scope',
      type: 'scope',
      heading: 'What I do and don’t offer',
      note: 'I don’t offer home IT support, hardware repairs, managed IT, round-the-clock cover or specialist cyber security.',
      lead: 'I work with businesses on:',
      items: ['Software setup and configuration', 'Permissions and access', 'Integrations between tools', 'General technology advice'],
    },
  ],
  faqs: [
    { q: 'Do I need to know what the solution is?', a: 'No. Describe the question or problem in your own words and we’ll work out the next step.' },
    { q: 'What can be done in two hours?', a: 'It depends on what you need. Often I won’t know until I’ve looked. If more time would help, I tell you what it would cost and you decide.' },
    { q: 'What if a problem can’t be fixed?', a: 'The time is still charged. I explain what I found and what your options are, including who might be better placed to help.' },
    { q: 'Do you help with Microsoft 365 and Google Workspace?', a: 'Yes, with setup, configuration, permissions, shared email and connecting them to other tools, where it is within what I can do competently.' },
    { q: 'Will you need access to our accounts?', a: 'Sometimes. We agree what access is needed and how to give it safely. Please don’t send passwords through the website.' },
    { q: 'Will you recommend specific software?', a: 'Where there is a good basis for it. Recommendations are independent and based on your requirements rather than promoting a particular provider.' },
    { q: 'How do I pay?', a: `We agree the work and cost first, and I invoice afterwards. The minimum initial engagement is ${minimum}, covering up to two hours.` },
    { q: 'How quickly can you start?', a: 'We agree a realistic time once I know what is involved.' },
    { q: 'Do you offer ongoing support?', a: 'I don’t offer a standard support package. You can come back whenever you need more help, or we can agree a longer-term engagement, quoted around what it would cover.' },
  ],
  callOption: { note: 'If you’d rather talk first, start with a free 20-minute conversation about what you want to achieve.', location: 'support_closing' },
  closing: {
    heading: 'What would you like help with?',
    body: 'Tell me what’s happening, or what you’re trying to decide, in your own words.',
  },
  meta: {
    title: 'Technology Consultancy & Business Support | William Langdown',
    description: `Independent advice and hands-on help with business software, Microsoft 365 and Google Workspace. From ${minimum} for up to two hours.`,
    serviceType: 'Technology consultancy and support',
  },
}
