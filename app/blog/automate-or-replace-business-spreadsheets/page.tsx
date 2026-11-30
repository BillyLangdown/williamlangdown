import Link from 'next/link'
import ArticleShell from '@/components/article/ArticleShell'
import { ArticlePanel, ArticleTable } from '@/components/article/blocks'
import { DecisionGuide } from '@/components/article/diagrams'
import { getGuide } from '@/lib/guides'
import { guideMetadata } from '@/lib/article/guideMetadata'
import { contactHref } from '@/lib/site'

const guide = getGuide('automate-or-replace-business-spreadsheets')!
export const metadata = guideMetadata(guide)
export const revalidate = 3600

const Source = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

export default function Page() {
  return (
    <ArticleShell guide={guide}>
      <>
      <h2>The short answer</h2>
      <p>
        Automate when the spreadsheet holds the information well and the trouble is repetitive work around it. Replace it
        when the way it stores or controls information is the problem. If neither is true, improving the sheet, or leaving
        it alone, may be the right decision. Not every problem calls for new technology.
      </p>

      <h2>Four approaches</h2>

      <h3>1. Keep and improve the spreadsheet</h3>
      <p>
        Tidy the structure, keep one shared copy, add checks and drop-down lists, and make ownership clear. This suits a
        simple record used by a few people, where mistakes can be spotted and corrected.
      </p>

      <h3>2. Automate repetitive tasks around it</h3>
      <p>
        The sheet stays, while software sends reminders, copies details from a form or produces a regular summary. This
        suits predictable steps with clear rules, where the information in the sheet is reliable.
      </p>

      <h3>3. Move to established software</h3>
      <p>
        A product built for the job takes over the record and the workflow. This suits common needs such as customer
        records, accounting, scheduling or job management, where a product fits without awkward workarounds.
      </p>

      <h3>4. Develop a custom application</h3>
      <p>
        Software is built around your process. This is worth investigating when the process is specific to you, suitable
        products have been checked and fall short, the work is frequent or important enough to justify the cost and
        someone will be responsible for it over time.
      </p>

      <h2>What to consider</h2>
      <ArticleTable
        caption="Practical considerations when choosing an approach"
        head={['Consideration', 'Ask', 'Why it changes the answer']}
        rows={[
          ['Frequency of manual work', 'How often is the step done, and how long does it take?', 'Rare tasks may not repay automating'],
          ['Number of users', 'Who enters, changes and only reads information?', 'More editors make a shared sheet harder to control'],
          ['Data complexity', 'Is it one list, or linked customers, jobs and visits?', 'Linked records are harder to keep right in sheets'],
          ['Reliability', 'What happens if a step is missed or runs twice?', 'Important steps need checks, alerts and a fallback'],
          ['Access permissions', 'Must some people be kept from some information?', 'This can rule out a single shared file'],
          ['Collaboration', 'Do people work on the same records at the same time, away from a desk?', 'Phone use and simultaneous work need proper support'],
          ['Existing integrations', 'What can your current software connect to on your plan?', 'This decides what automation is practical'],
          ['Reporting', 'Which questions must be answered, and how quickly?', 'History and combined sources need structure'],
          ['Future growth', 'What is likely to change in the next year or two?', 'Plan for realistic change, not every possibility'],
          ['Cost and effort', 'What will it take to start, run and change?', 'The benefit has to justify all three'],
        ]}
      />

      <h2>Where common tools fit</h2>
      <p>
        These are examples, not recommendations. The right choice depends on what you already use and what the job needs.
      </p>
      <ul>
        <li>
          <strong>Microsoft Power Automate</strong> can move information and trigger actions between services, including
          Excel. The{' '}
          <Source href="https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/">
            Excel Online (Business) connector documentation
          </Source>{' '}
          lists limits that matter: it supports files up to 25 MB, and Microsoft advises against several clients writing to
          the same file at the same time.
        </li>
        <li>
          <strong>Microsoft Power Apps</strong> can put forms and screens over business data. Check what your licence
          includes and where the data would be stored.
        </li>
        <li>
          <strong>Google Workspace</strong> offers shared spreadsheets and forms that may be enough for a simple process.
          Google currently states a limit of{' '}
          <Source href="https://support.google.com/drive/answer/37603">20 million cells or 100 MB for a Google Sheets file</Source>.
          A process can become unmanageable long before any technical limit.
        </li>
        <li>
          <strong>n8n</strong> is a workflow automation tool offered as a hosted service and in a{' '}
          <Source href="https://n8n.io/pricing">self-hosted version</Source>. Hosting it yourself means being responsible
          for keeping it running and secure.
        </li>
      </ul>

      <h2>Four examples, four different answers</h2>
      <ArticlePanel title="These businesses are made up">
        <p>They show how the same question can lead to different decisions. They are not client projects.</p>
      </ArticlePanel>

      <h3>The annual planning budget: keep it</h3>
      <p>
        One manager maintains a budget and shares a summary each month. It changes as plans change. Flexibility is the
        point. A backup, clear labels and a note explaining the main formulas are enough.
      </p>

      <h3>The weekly report: automate around it</h3>
      <p>
        A coordinator keeps a reliable job list, then spends part of each Friday copying figures into an email. The list is
        sound. Producing the summary automatically, with a check before it is sent, leaves the familiar tool in place.
      </p>

      <h3>The sales follow-ups: use established software</h3>
      <p>
        Five people track enquiries in one sheet and miss follow-ups. This is a common need, and customer relationship
        management software is made for it. Trying a suitable product with real enquiries makes more sense than building
        one.
      </p>

      <h3>The unusual inspection process: investigate custom software</h3>
      <p>
        A business records inspections with rules that depend on equipment type, site and previous results. Staff work
        from phones, and two products have been tried but cannot follow the rules. A scoped custom tool is worth
        investigating, starting with one inspection type.
      </p>

      <h2>A decision guide</h2>
      <p>
        Use this for one spreadsheet and one process. It suggests what to investigate first, not what to buy.
      </p>
      <DecisionGuide
        title="What should you investigate?"
        questions={[
          {
            question: 'Would the problem remain if the same people used a different tool?',
            stopOn: 'Yes',
            outcome: 'Fix the process first',
            detail: 'Agree ownership, steps and how information is reported. Then start this guide again.',
          },
          {
            question: 'Is it used by one or two people, with mistakes that are easy to spot and cheap to fix?',
            stopOn: 'Yes',
            outcome: 'Keep the spreadsheet',
            detail: 'Back it up and note how it works.',
          },
          {
            question: 'Would a clearer structure, checks, one shared copy and named owners solve it?',
            stopOn: 'Yes',
            outcome: 'Improve the spreadsheet',
            detail: 'Make those changes and review the results after a few weeks.',
          },
          {
            question: 'Is the information sound, with the trouble mainly in repeated steps around it?',
            stopOn: 'Yes',
            outcome: 'Automate those tasks',
            detail: 'Check what your tools can connect to, and plan what happens when a step fails.',
          },
          {
            question: 'Can established software do the job without awkward workarounds, at an acceptable ongoing cost?',
            stopOn: 'Yes',
            outcome: 'Adopt established software',
            detail: 'Test it with real examples and check you can export your data.',
          },
          {
            question: 'Is the process specific, frequent or important enough to justify owning software, with someone to look after it?',
            stopOn: 'No',
            outcome: 'Improve what you have and revisit later',
            detail: 'A build is hard to justify for now. Note what would need to change.',
          },
        ]}
        otherwise={{ outcome: 'Investigate custom software', detail: 'Agree the smallest useful first version, its cost and who will maintain it.' }}
        note="If you do not know an answer, finding it out is the next step. A real decision may combine approaches, such as improving the sheet and automating one task."
      />

      <h2>Before you decide</h2>
      <p>
        Test the preferred approach on a small part of the work. Decide how you will know it helped, who will look after it
        and how you would go back. My guide to{' '}
        <Link href="/blog/cost-of-replacing-spreadsheets-with-custom-software">
          the cost of replacing spreadsheets
        </Link>{' '}
        shows how to compare options, and{' '}
        <Link href="/blog/when-should-a-business-replace-spreadsheets-with-custom-software">
          when to replace a spreadsheet
        </Link>{' '}
        covers the warning signs. For help with repetitive steps, see{' '}
        <Link href="/services/workflow-automation">workflow automation</Link>. If the answer is still unclear,{' '}
        <Link href={contactHref('spreadsheet-options')}>send me a message</Link>.
      </p>
      </>
    </ArticleShell>
  )
}
