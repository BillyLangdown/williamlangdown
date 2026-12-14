import { BookOpen, CodeXml, FileText, FlaskConical, ListChecks, Settings2, Sparkles, Unplug, Workflow } from 'lucide-react'
import { HOURLY_RATE, MINIMUM_FEE, formatPrice } from '@/lib/servicePricing'
import type { CommercialService } from './types'

const minimum = formatPrice(MINIMUM_FEE)
const hourly = formatPrice(HOURLY_RATE)

export const implementation: CommercialService = {
  key: 'implementation',
  path: '/services/technology-implementation',
  title: 'Technology Implementation Projects',
  intro: 'Choosing, implementing and connecting the technology your business works with, from a small improvement to custom software.',
  cta: 'Send a message',
  callFirst: true,
  enquiryHref: '/contact?service=technology-implementation',
  pricing: { price: 'Individually quoted', details: [], words: true },
  deliverables: ['Scope and price agreed before work begins', 'Existing tools considered before building anything', 'Tested and handed over so you can use it'],
  engagement: [`Smaller pieces of work start at ${minimum}, which covers up to two hours. You don’t need a review first.`],
  sections: [
    {
      id: 'who',
      type: 'statement',
      heading: 'Who it is for',
      paragraphs: [
        'Businesses that want to introduce, improve or connect technology to solve a particular problem.',
        'That might mean choosing and setting up software, connecting systems, improving a process, building an internal tool or using AI where it helps.',
        'You don’t need a review first. If we can understand the job from a conversation, we can start.',
      ],
    },
    {
      id: 'capabilities',
      type: 'capabilities',
      heading: 'Technology built around your business',
      items: [
        { Icon: Workflow, name: 'Workflow automation', href: '/services/workflow-automation', body: 'Reduce repetitive manual work through appropriately designed automated processes.' },
        { Icon: Unplug, name: 'Software integrations', href: '/services/software-integrations', body: 'Connect existing systems so information can move between them more effectively.' },
        { Icon: Sparkles, name: 'AI implementation', href: '/services/ai-implementation', body: 'Introduce practical AI capabilities where they address a genuine business requirement.' },
        { Icon: CodeXml, name: 'Custom software', href: '/services/custom-software', body: 'Develop internal tools and software where existing products cannot adequately meet business requirements.' },
      ],
    },
    {
      id: 'included',
      type: 'deliverables',
      heading: 'What you can expect',
      intro: 'The exact deliverables depend on the agreed project scope. Typical implementation deliverables may include these.',
      items: [
        { Icon: ListChecks, name: 'Agreed requirements and implementation scope' },
        { Icon: Settings2, name: 'Software configuration, integrations or development' },
        { Icon: FlaskConical, name: 'Functional testing' },
        { Icon: FileText, name: 'Relevant documentation' },
        { Icon: BookOpen, name: 'Handover and user guidance' },
      ],
      aside: {
        heading: 'Separate from the project work',
        body: 'Ongoing support, third party subscriptions, software licences and future development are separate from the project work. They are only part of it where the agreed scope says so.',
      },
    },
    {
      id: 'how',
      type: 'stages',
      heading: 'How a larger project usually runs',
      intro: 'A small job needs far less of this.',
      items: [
        { Icon: ListChecks, name: 'Requirements and scope', body: 'Agree what the solution needs to achieve, the work involved and how successful delivery will be assessed.' },
        { Icon: Settings2, name: 'Design and development', body: 'Configure existing tools or develop the agreed solution around the business requirements.' },
        { Icon: FlaskConical, name: 'Testing and refinement', body: 'Check the solution against agreed requirements and address issues identified during testing.' },
        { Icon: BookOpen, name: 'Handover', body: 'Provide appropriate documentation and guidance so the business can use and manage the solution.' },
      ],
    },
    {
      id: 'pricing',
      type: 'pricing',
      heading: 'Pricing based on your requirements',
      paragraphs: [
        `Smaller pieces of work start at ${minimum}, which covers up to two hours, with additional hours at ${hourly}. Larger ones are quoted for the whole job. Either way, you agree the cost first.`,
        'Custom software usually takes many days, because it needs testing and looking after, and I’ll be clear about that before you commit.',
      ],
      lead: 'The final price may depend on:',
      items: [
        'Complexity of the existing systems',
        'Number of processes and integrations involved',
        'Custom development requirements',
        'Data migration and security considerations',
        'Testing and handover requirements',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need a business systems review first?',
      a: 'No. If we can understand the job from a conversation, we can start.',
    },
    {
      q: 'Can you work with our existing software?',
      a: 'Where practical. I look at improving and connecting existing systems before recommending replacements.',
    },
    {
      q: 'How much will my project cost?',
      a: `It depends on the work. Smaller pieces of work start at ${minimum} and larger projects are quoted. You approve the cost first.`,
    },
    {
      q: 'Will we need to purchase additional software?',
      a: 'It depends on the solution. Third party subscriptions and licences are separate from the project work, so include them when we discuss the scope and your budget.',
    },
    {
      q: 'What happens after implementation?',
      a: 'You receive a handover with appropriate documentation and guidance. Ongoing support, maintenance and future development are not automatically included.',
    },
    {
      q: 'Can you work with our existing IT provider?',
      a: 'Yes, where the project calls for it and the necessary access and information are available. Responsibilities are agreed as part of the scope.',
    },
    {
      q: 'How do I pay?',
      a: 'Smaller work is invoiced afterwards. For larger projects we agree the payment arrangements individually.',
    },
    {
      q: 'How long does a project take?',
      a: 'It depends on the project. We agree timing before work starts.',
    },
    {
      q: 'How much of my time will you need?',
      a: 'It depends on the work. I’ll tell you what’s needed before we start.',
    },
    {
      q: 'Will it disrupt my business?',
      a: 'We plan any changes around your working day and discuss likely disruption beforehand.',
    },
  ],
  callOption: { note: '', location: 'implementation_closing' },
  closing: {
    heading: 'Have a project in mind?',
    body: 'Tell me what you want to improve or build, and we can discuss what it would involve.',
  },
  meta: {
    title: 'Technology Implementation Projects | William Langdown',
    description: 'Software selection and implementation, systems integration, process improvement, internal tools and practical AI for UK businesses.',
    serviceType: 'Technology implementation',
  },
}
