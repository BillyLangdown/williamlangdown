import { ArrowUpDown, ClipboardList, Compass, FileSearch, MessagesSquare, PencilLine, SearchCheck, Sparkles, Wrench } from 'lucide-react'
import { introOffers, offerDisplay } from '@/lib/servicePricing'
import type { CommercialService } from './types'

export const consultation: CommercialService = {
  key: 'consultation',
  path: '/services/technology-consultation',
  title: 'Technology consultation',
  intro:
    'Get independent advice on how technology could help your business, whether you’re considering new software, experiencing problems with existing systems or unsure where to start.',
  cta: 'Enquire about a consultation',
  enquiryHref: '/contact?service=technology-consultation',
  pricing: offerDisplay(introOffers.consultation),
  deliverables: ['One-hour consultation meeting', 'One hour to research and write your plan', 'Clear next steps you can act on'],
  engagement: ['An advisory engagement.', 'Sending an enquiry does not book a time or take payment.'],
  sections: [
    {
      id: 'who',
      type: 'cards',
      heading: 'When a consultation can help',
      items: [
        { Icon: ArrowUpDown, name: 'Choosing new software', body: 'You are considering different tools and want independent advice before committing.' },
        { Icon: Wrench, name: 'Improving existing systems', body: 'Your current software is causing difficulties or is not being used effectively.' },
        { Icon: Sparkles, name: 'Exploring automation and AI', body: 'You want to understand where these technologies could provide practical value.' },
        { Icon: Compass, name: 'Getting a clearer direction', body: 'You know something could work better but are unsure what to investigate or change.' },
      ],
    },
    {
      id: 'receive',
      type: 'deliverables',
      heading: 'What you’ll take away',
      items: [
        { Icon: MessagesSquare, name: 'A focused consultation', body: 'A one-hour discussion about your business, current technology and the specific questions or challenges you want to address.' },
        { Icon: FileSearch, name: 'Independent research', body: 'Follow-up investigation into relevant software, approaches and potential solutions.' },
        { Icon: ClipboardList, name: 'A written action plan', body: 'A concise summary of recommendations, priorities and practical next steps.' },
      ],
      note: 'This is an advisory engagement. It is not a detailed investigation of your business systems or an implementation project.',
    },
    {
      id: 'how',
      type: 'stages',
      heading: 'How it works',
      items: [
        { Icon: PencilLine, name: 'Before the consultation', body: 'Share some background about your business and what you would like to discuss.' },
        { Icon: MessagesSquare, name: 'During the consultation', body: 'We explore your questions, current systems and potential options.' },
        { Icon: SearchCheck, name: 'After the consultation', body: 'I carry out relevant follow-up research and provide written recommendations.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'How is this different from the free 20-minute call?',
      a: 'The free call is a short conversation to understand your situation and see whether I’m a good fit. The consultation gives your questions a full hour, then independent research and a written action plan. You don’t need to have the call before arranging a consultation.',
    },
    { q: 'Do I need technical knowledge?', a: 'No. Describe the question or problem in your own words. Part of my role is helping you understand the options.' },
    {
      q: 'Can we discuss more than one technology question?',
      a: 'Yes, within the hour. It is not long enough to investigate several business processes in depth, so we concentrate on what matters most to you.',
    },
    { q: 'Is the consultation available remotely?', a: 'Yes. I am based in Somerset and work with businesses across the UK, locally and remotely.' },
    {
      q: 'Will you recommend specific software?',
      a: 'Where there is a good basis for it. Recommendations are independent and based on your requirements rather than promoting a particular provider.',
    },
    { q: 'Am I required to commission further work?', a: 'No. There is no obligation to buy another service.' },
    {
      q: 'How do I pay for a consultation?',
      a: 'You pay in full before the meeting.',
    },
    {
      q: 'When will I get my consultation plan?',
      a: 'Usually within 5 working days of our meeting.',
    },
    {
      q: 'How much of my time will you need?',
      a: 'It depends on the work. I’ll tell you what’s needed before we start.',
    },
  ],
  callOption: {
    location: 'consultation_closing',
    note: 'The consultation is an hour of dedicated discussion, followed by research and written recommendations. If you’d like to check I’m the right person first, there’s an optional shorter conversation.',
  },
  closing: {
    heading: 'Have a technology question?',
    body: 'Tell me a little about your business and what you would like to discuss.',
  },
  meta: {
    title: 'Technology Consultation for UK Businesses | William Langdown',
    description: 'Independent technology advice for businesses, including a one-hour consultation, follow-up research and a written action plan.',
    serviceType: 'Technology consultation',
  },
}
