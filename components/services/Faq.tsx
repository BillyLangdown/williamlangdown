import SharedFaq from '@/components/system/Faq'
import { IMPLEMENTATION_FROM, formatPrice } from '@/lib/servicePricing'

const questions = [
  {
    q: 'Do I need to know what technology I need before getting in touch?',
    a: 'No. Part of my role is helping you understand the problem and identify suitable options.',
  },
  {
    q: 'Can you work with the software my business already uses?',
    a: 'Yes. Where practical, I look at improving and connecting existing systems before recommending replacements.',
  },
  {
    q: 'Do I have to book a consultation before commissioning a project?',
    a: 'No. The consultation, systems review and implementation services can be commissioned independently.',
  },
  {
    q: 'How much does implementation cost?',
    a: `Implementation projects start from ${formatPrice(IMPLEMENTATION_FROM)}. The final cost depends on the requirements, complexity and scope of the agreed work.`,
  },
  {
    q: 'Do you work with businesses outside Somerset?',
    a: 'Yes. I am based in Somerset and work with businesses across the UK.',
  },
]

export default function Faq() {
  return <SharedFaq questions={questions} />
}
