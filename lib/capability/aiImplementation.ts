import { BookOpen, FileSearch, FileText, FlaskConical, Inbox, ListFilter, Mails, PlugZap, Search, ShieldCheck, SquarePen, Tags, UserCheck } from 'lucide-react'
import type { CapabilityContent } from '@/lib/capability/types'
import { ARTICLES, RELATED } from '@/lib/capability/related'
import { contactHref } from '@/lib/site'
import { IMPLEMENTATION_FROM, formatPrice } from '@/lib/servicePricing'

const from = formatPrice(IMPLEMENTATION_FROM)

export const aiImplementation: CapabilityContent = {
  key: 'aiImplementation',
  path: '/services/ai-implementation',
  title: 'Practical AI implementation for businesses',
  intro: 'Identify where artificial intelligence can provide genuine business value and introduce it into your existing processes appropriately.',
  cta: 'Discuss your requirements',
  enquiryHref: contactHref('ai-implementation'),
  topic: 'ai-implementation',
  sections: [
    {
      id: 'problems',
      type: 'cards',
      heading: 'Where AI may be worth considering',
      intro: 'AI is not always the most appropriate answer. Conventional automation or a feature in your existing software may be more reliable and cost less.',
      items: [
        { Icon: FileText, name: 'Time-consuming document processing', body: 'Staff read through documents to find, check and file the same kinds of information.' },
        { Icon: ListFilter, name: 'Repetitive information extraction', body: 'Names, dates and requirements are picked out of emails and attachments and typed in elsewhere.' },
        { Icon: Mails, name: 'Large volumes of routine enquiries', body: 'Similar questions arrive again and again, and each one has to be read, sorted and answered.' },
        { Icon: Search, name: 'Difficulty finding internal information', body: 'The answer exists somewhere in your documents, but finding it takes too long.' },
      ],
    },
    {
      id: 'example',
      type: 'comparison',
      heading: 'What could AI assistance look like?',
      intro: 'A business receives documents and emails containing information that has to be organised.',
      before: {
        heading: 'The current process',
        items: [
          'Staff open each document or message and read it',
          'The relevant information is identified and extracted by hand',
          'It is organised and typed into an existing system',
        ],
      },
      after: {
        heading: 'A possible AI-assisted process',
        items: [
          'Relevant information is extracted from the message or document',
          'Anything uncertain is flagged',
          'A person reviews the results and approves or edits them',
          'The existing system is updated after approval',
        ],
      },
      note: 'Illustrative example, not a client project. AI output can be wrong, which is why a person reviews it.',
    },
    {
      id: 'capabilities',
      type: 'list',
      heading: 'Where I can help with AI',
      intro: 'Specific tasks, built into workflows you already run, with a person in charge of the result.',
      note: 'Whether you run a small business or a larger organisation, the starting point is the task rather than the technology.',
      items: [
        { Icon: FileSearch, name: 'AI-assisted document processing', body: 'Read incoming documents and prepare the details for someone to check.' },
        { Icon: Tags, name: 'Information extraction and classification', body: 'Pull fields from messages and files, and sort enquiries by type so they reach the right person.' },
        { Icon: BookOpen, name: 'Internal knowledge tools', body: 'Help staff search your own information, with a way to check where an answer came from.' },
        { Icon: Inbox, name: 'AI-assisted administrative workflows', body: 'Summarise long enquiries and draft replies from your own information, ready for review.' },
        { Icon: PlugZap, name: 'AI integration with existing software', body: 'Add an AI step to the systems you use, where their interfaces allow it.' },
        { Icon: UserCheck, name: 'Human review and approval', body: 'Decide what a person must check or approve before anything is sent or saved.' },
      ],
    },
    {
      id: 'choosing',
      type: 'technology',
      heading: 'Choosing the right tool for each step',
      intro: 'AI is one option among several, and often not the best. Most good solutions mix all three.',
      groups: [
        { name: 'Plain rules', body: 'Predictable work with a known answer, such as matching an invoice number to an order, calculating a quote from a price list or copying a form field into the CRM.' },
        { name: 'AI drafts, a person approves', body: 'Reading and writing where a check is enough, such as summarising a long enquiry, drafting a reply or pulling fields out of a supplier PDF.' },
        { name: 'A person decides', body: 'Judgement, or mistakes that are costly, such as refunds, contracts, pricing exceptions, complaints and sensitive messages.' },
      ],
      note: 'The appropriate technology and provider depend on your requirements, the information involved and the software you already use.',
    },
    {
      id: 'safeguards',
      type: 'principles',
      heading: 'Accuracy, oversight and your data',
      items: [
        { name: 'Accuracy', body: 'AI makes mistakes and can sound sure when it does. I do not promise guaranteed accuracy or complete autonomy.' },
        { name: 'Human oversight', body: 'Outputs are checked against rules where possible, and doubtful cases go to a person.' },
        { name: 'Sensitive information', body: 'Using AI usually means sending text to an outside provider. We decide what is sent, remove or mask what we can, and read the provider’s data terms.' },
        { name: 'Data protection', body: 'I cannot give legal advice or guarantee compliance, so if UK GDPR or sector rules apply, take advice on your own situation too.' },
      ],
    },
    {
      id: 'process',
      type: 'stages',
      heading: 'How an AI project works',
      items: [
        { Icon: SquarePen, name: 'Pick the task', body: 'Where AI would help and where it would not.' },
        { Icon: FileText, name: 'Written scope and price', body: 'Including estimated AI usage costs.' },
        { Icon: FlaskConical, name: 'Test on your examples', body: 'See how it behaves before relying on it.' },
        { Icon: ShieldCheck, name: 'Hand over', body: 'With the checks, alerts and documentation in place.' },
      ],
    },
    {
      id: 'experience',
      type: 'experience',
      heading: 'My experience so far',
      paragraphs: ['I have not published an AI case study yet. My work to date is in software and web development, and any AI step is tested on your examples before it goes live.'],
      link: { href: '/case-studies', label: 'See delivered work' },
    },
  ],
  faqs: [
    {
      q: 'How do I know whether my business needs AI?',
      a: 'Start with the task. If it involves reading or drafting varied text and someone can check the result, AI may help. If the rules are fixed, or your current software already handles it, you probably do not need AI.',
    },
    {
      q: 'What is the difference between AI and conventional automation?',
      a: 'Conventional automation follows rules you define and behaves predictably. AI interprets text or documents that vary, but it can be wrong, so its output needs checks. Many solutions use both.',
    },
    {
      q: 'Can AI work with our existing software?',
      a: 'Often, where the software provides a suitable way to connect. It depends on its APIs, permissions, licensing and technical limits, which need checking first.',
    },
    {
      q: 'How is sensitive business information handled?',
      a: 'We decide what is sent to any AI provider, remove or mask what we can and read the provider’s data terms. Some information may be better kept out altogether. I cannot give legal advice or guarantee compliance.',
    },
    {
      q: 'Will staff still need to review AI-generated outputs?',
      a: 'Usually, yes. Outputs are not always accurate. Where mistakes would matter, a person approves the result before anything is sent or saved.',
    },
    {
      q: 'How much does AI implementation cost?',
      a: `It is priced like other automation work, which typically starts from ${from} for a properly scoped project. The final price depends on the task, the volume and how much testing it needs. AI provider usage is paid directly by you.`,
      link: { href: '/services/technology-implementation', label: 'How implementation is priced' },
    },
  ],
  articles: [ARTICLES.agentic, ARTICLES.construction],
  related: [RELATED.workflow, RELATED.integrations],
  closing: {
    heading: 'Thinking about AI for a specific task?',
    body: 'Describe the task and the information involved, and I will tell you whether AI looks sensible or whether something simpler would do.',
  },
  meta: {
    title: 'AI Implementation Consultant UK | William Langdown',
    description: 'Practical AI for document processing, enquiry triage and draft replies with human approval. Somerset-based, working with UK businesses.',
    schemaName: 'Practical AI implementation',
    serviceType: 'AI implementation for business workflows',
  },
}
