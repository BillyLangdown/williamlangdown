import SharedFaq from '@/components/system/Faq'
import { DAY_RATE, HOURLY_RATE, MINIMUM_FEE, formatPrice } from '@/lib/servicePricing'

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
    q: 'Do I need to choose a service first?',
    a: 'No. Tell me what’s happening and we’ll work out the next step. None of the services requires another.',
  },
  {
    q: 'How much does it cost?',
    a: `The minimum is ${formatPrice(MINIMUM_FEE)}, which includes two hours. After that it’s ${formatPrice(HOURLY_RATE)} an hour or ${formatPrice(DAY_RATE)} for eight hours, agreed first. Larger projects are quoted individually.`,
  },
  {
    q: 'Do you work with businesses outside Somerset?',
    a: 'Yes. I am based in Somerset and work with businesses across the UK.',
  },
]

export default function Faq() {
  return <SharedFaq questions={questions} />
}
