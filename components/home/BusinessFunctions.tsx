import { ChartNoAxesCombined, Database, MessagesSquare, Receipt, UsersRound, Workflow } from 'lucide-react'
import FeatureHeading from '@/components/system/FeatureHeading'

const functions = [
  { Icon: UsersRound, name: 'Customer relationship management', body: 'Managing enquiries, customer records, sales pipelines and follow-ups.' },
  { Icon: Workflow, name: 'Business operations', body: 'Improving internal workflows, approvals, scheduling and everyday processes.' },
  { Icon: ChartNoAxesCombined, name: 'Data and reporting', body: 'Bringing information together and making it easier to understand.' },
  { Icon: Receipt, name: 'Finance and administration', body: 'Reducing manual invoicing, document processing and duplicate data entry.' },
  { Icon: Database, name: 'Business systems', body: 'Improving existing software, connecting platforms and replacing unsuitable tools.' },
  { Icon: MessagesSquare, name: 'Customer service', body: 'Managing communications, handling routine enquiries and improving response times.' },
]

/* Structured content set straight into the page, deliberately not a card, and
   informational only: no links, so no hover or pointer treatment. From 560 a
   rule separates each row; on phones spacing alone does. There is no column gap, so in two columns the two halves
   of each rule meet, and the outer edges line up with the section heading. In
   two columns each pair shares its heading and description lines through
   subgrid, so both stay top aligned when one heading wraps. The icon tile has
   the same size, radius and proportions as the one in GrowthIntro. */
export default function BusinessFunctions() {
  return (
    <ul className="grid grid-cols-1 min-[560px]:grid-cols-2">
      {functions.map(({ Icon, name, body }) => (
        <li
          key={name}
          className="grid content-start border-ink/10 py-3 min-[560px]:border-t min-[560px]:py-6 first:border-t-0 first:pt-0 last:pb-0 min-[560px]:row-span-2 min-[560px]:grid-rows-subgrid min-[560px]:odd:pr-3 min-[560px]:even:pl-3 min-[560px]:[&:nth-child(2)]:border-t-0 min-[560px]:[&:nth-child(2)]:pt-0 min-[560px]:[&:nth-last-child(2)]:pb-0"
        >
          <FeatureHeading Icon={Icon}>{name}</FeatureHeading>
          <p className="mt-2 text-sm leading-normal text-secondary">{body}</p>
        </li>
      ))}
    </ul>
  )
}
