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
    q: 'What happens on the free call?',
    a: 'We talk about what you’re trying to achieve, whether I can help and what the next step might be. Work on your systems starts with paid consultancy.',
  },
  {
    q: 'How much does it cost?',
    a: `Initial consultancy is ${formatPrice(MINIMUM_FEE)} for up to two hours, then ${formatPrice(HOURLY_RATE)} for each additional hour. An agreed eight-hour day is ${formatPrice(DAY_RATE)}. Longer-term engagements and implementation projects are quoted individually.`,
  },
  {
    q: 'Do you work with businesses outside Somerset?',
    a: 'Yes. I am based in Somerset and work with businesses across the UK.',
  },
]

export default function Faq() {
  return <SharedFaq questions={questions} />
}
