import { BookOpen, CodeXml, FileText, FlaskConical, ListChecks, Settings2, Sparkles, Unplug, Workflow } from 'lucide-react'
import { IMPLEMENTATION_FROM, formatPrice, implementationDisplay } from '@/lib/servicePricing'
import type { CommercialService } from './types'

const from = formatPrice(IMPLEMENTATION_FROM)

export const implementation: CommercialService = {
  key: 'implementation',
  path: '/services/technology-implementation',
  title: 'Technology implementation',
  intro:
    'Put practical technology improvements into place, from automating repetitive work and connecting existing software to developing tools around your business requirements.',
  cta: 'Discuss your project',
  enquiryHref: '/contact?service=technology-implementation',
  pricing: implementationDisplay,
  deliverables: ['Individually scoped implementation', 'Development and configuration', 'Testing and handover'],
  engagement: ['Not every project can be delivered for the starting price.', 'Scope and price are agreed before implementation begins.'],
  sections: [
    {
      id: 'who',
      type: 'statement',
      heading: 'Who it is for',
      paragraphs: [
        'Businesses that want to introduce, improve or connect technology to address an agreed business requirement.',
        'You do not need a systems review first if you already understand what you need clearly enough to scope it.',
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
      heading: 'What is included',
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
      heading: 'From requirements to a working solution',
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
        'Where several pieces of work need to fit together, such as an integration, a custom tool and a new website, they can be scoped and delivered as one engagement. You do not need a finished brief: a first conversation is enough to start.',`Projects start from ${from} and are individually scoped. The scope and price are agreed before implementation begins.`],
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
      a: 'No. A review is not compulsory when the requirements are already sufficiently understood. If they are not yet clear, a review can help to establish them.',
    },
    {
      q: 'Can you work with our existing software?',
      a: 'Where practical. I look at improving and connecting existing systems before recommending replacements.',
    },
    {
      q: 'How much will my project cost?',
      a: `Projects start from ${from}. The final price depends on the requirements, complexity and scope, and is agreed before implementation begins.`,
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
      q: 'How do I pay for implementation?',
      a: '50% before work starts and 50% on delivery.',
    },
    {
      q: 'How long does implementation take?',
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
  callOption: {
    location: 'implementation_closing',
    note: 'Implementation is the work of building a solution and putting it in place. If you’re still working out what the project involves, you can talk it over with me first, although it isn’t required.',
  },
  closing: {
    heading: 'Have a project in mind?',
    body: 'Tell me what you want to improve or build, and we can discuss what it would involve.',
  },
  meta: {
    title: 'Business Technology Implementation | William Langdown',
    description: 'Practical technology implementation for UK businesses, including workflow automation, software integrations, AI and custom software.',
    serviceType: 'Technology implementation',
  },
}
