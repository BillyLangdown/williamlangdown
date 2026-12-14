import {
  ClipboardList,
  Copy,
  ListOrdered,
  Replace,
  SearchCheck,
  TrendingUp,
  Unplug,
  Waypoints,
} from 'lucide-react'
import { REVIEW_FROM, formatPrice } from '@/lib/servicePricing'
import type { CommercialService } from './types'

const from = formatPrice(REVIEW_FROM)

export const systemsReview: CommercialService = {
  key: 'systemsReview',
  path: '/services/business-systems-review',
  title: 'Business Systems Review',
  intro: 'For when a process or system is causing extra work and it isn’t clear what should change.',
  cta: 'Send a message',
  callFirst: true,
  enquiryHref: '/contact?service=business-systems-review',
  pricing: { price: `From ${from}`, details: ['For a clearly scoped review'] },
  deliverables: ['We agree what to look at before I start', 'I find where the difficulties are and why', 'You get practical recommendations in writing'],
  engagement: [`${from} covers a clearly scoped review that fits within eight hours, including the investigation, written recommendations and a follow-up conversation. More extensive reviews are quoted individually.`],
  sections: [
    {
      id: 'who',
      type: 'cards',
      heading: 'When a systems review can help',
      intro:
        'For organisations of any size that suspect something could work better but are not sure what is possible, or what would be worth the cost.',
      items: [
        { Icon: Copy, name: 'Repetitive administration', body: 'Staff spend significant time completing manual tasks that may not require manual intervention.' },
        { Icon: Unplug, name: 'Disconnected software', body: 'Information is repeatedly entered, transferred or checked across different systems.' },
        { Icon: Waypoints, name: 'Processes that are difficult to manage', body: 'Work is delayed or mistakes occur because responsibilities, information or procedures are unclear.' },
        { Icon: Replace, name: 'Systems that no longer meet your needs', body: 'Your business has outgrown its existing spreadsheets, software or internal processes.' },
      ],
    },
    {
      id: 'receive',
      type: 'deliverables',
      heading: 'A practical improvement plan',
      intro: 'You receive a written report, followed by a conversation to go through the findings and answer your questions.',
      items: [
        { Icon: SearchCheck, name: 'Current process findings', body: 'A clear explanation of how the agreed system or workflow operates and where problems have been identified.' },
        { Icon: ClipboardList, name: 'Improvement opportunities', body: 'Practical recommendations based on the findings, existing software and business requirements.' },
        { Icon: TrendingUp, name: 'Potential business impact', body: 'Indicative estimates of time savings, reduced administration or other measurable improvements where sufficient evidence is available.' },
        { Icon: ListOrdered, name: 'Prioritised recommendations', body: 'A clear explanation of which improvements should be considered first, including relevant dependencies, constraints and next steps.' },
      ],
      note: 'Where appropriate, the report includes indicative implementation costs or complexity assessments. It separates information you provided, what I observed, assumptions and estimates. Estimated benefits are not measured results, and savings are not guaranteed. Sometimes the right answer is that nothing needs to change, and the report says so and why.',
    },
    {
      id: 'scope',
      type: 'scope',
      heading: 'Understanding how your business works',
      intro: 'The review focuses on one agreed system or workflow, and we agree its scope before work begins.',
      lead: 'Depending on the requirements, the investigation may include:',
      items: [
        'Discussions with relevant staff and stakeholders',
        'Reviewing the current process and how work is completed, observed remotely or in person where practical',
        'Reviewing existing software and information flows',
        'Identifying delays, duplication, manual work and potential risks',
        'Establishing requirements for an improved process',
        'Assessing suitable technology and non-technology improvements, including feasibility, cost and security',
      ],
      note: 'The size of the review depends on what we agree to look at, and wider reviews take longer. If you have one small question, consultancy and support is the better place to start. This is not an audit of every department, system or process, and I do not offer management or general operational consultancy.',
    },
    {
      id: 'example',
      type: 'example',
      heading: 'An illustrative example',
      intro: 'A hypothetical situation to show what a review might investigate. It is not a client project or a promised outcome.',
      situationHeading: 'The existing process',
      paragraphs: [
        'A service business with a team of staff coordinates short-notice shift changes by phone calls, messages and spreadsheets. Managers spend time identifying replacements and confirming arrangements.',
        'The review would investigate how a change is requested, approved and shared, identify where information is missing or out of date, and assess suitable improvements.',
      ],
      recommendationsHeading: 'Recommendations might include',
      recommendations: ['A centralised process for requests', 'Shared visibility of shift changes', 'Automated notifications'],
    },
  ],
  faqs: [
    {
      q: 'What is included in a business systems review?',
      a: 'An investigation of an agreed system or workflow, a written report with findings and prioritised recommendations, and a follow-up conversation. The scope is agreed before work begins.',
    },
    {
      q: 'Can you review more than one workflow?',
      a: 'Yes. It changes how long the review takes, so we agree the scope and cost before any work begins.',
    },
    {
      q: 'Will you need access to our existing software?',
      a: 'It depends on the scope we agree. It usually helps to see how the software is used, and we agree what you need to show or share beforehand.',
    },
    {
      q: 'Will the review tell me how much money I could save?',
      a: 'Where there is sufficient evidence, the report gives indicative estimates and explains the assumptions behind them. What can be estimated depends on the evidence available, and no saving is guaranteed.',
    },
    {
      q: 'Is implementation included?',
      a: 'No. Carrying out the recommendations is optional, and is agreed and priced separately.',
    },
    {
      q: 'Can I implement the recommendations myself?',
      a: 'Yes. You can carry them out yourself, give them to another provider or ask me to do the work.',
    },
    {
      q: 'How do I pay for a systems review?',
      a: 'We agree the scope and cost first, and I invoice after the work. For a larger review we agree the payment arrangements beforehand.',
    },
    {
      q: 'How long does a review take?',
      a: 'It depends on the scope. We agree a realistic time before work starts.',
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
  callOption: { note: '', location: 'systems_review_closing' },
  closing: {
    heading: 'Is a process causing problems?',
    body: 'Tell me which system or workflow you have in mind, and we can discuss whether a review would help.',
  },
  meta: {
    title: 'Business Systems & Workflow Review | William Langdown',
    description:
      `A review of an agreed business system or workflow, with practical recommendations in writing. From ${from}.`,
    serviceType: 'Business systems and workflow review',
  },
}
