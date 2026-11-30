import Link from 'next/link'
import ArticleShell from '@/components/article/ArticleShell'
import { ArticlePanel, ArticleTable } from '@/components/article/blocks'
import { ProcessDiagram } from '@/components/article/diagrams'
import { getGuide } from '@/lib/guides'
import { guideMetadata } from '@/lib/article/guideMetadata'
import { contactHref } from '@/lib/site'

const guide = getGuide('excel-vs-property-maintenance-software')!
export const metadata = guideMetadata(guide)
export const revalidate = 3600

export default function Page() {
  return (
    <ArticleShell guide={guide}>
      <>
      <h2>The short answer</h2>
      <p>
        Excel can be enough when the number of repairs is manageable, one record is kept up to date and anyone covering
        can see what happens next. It becomes a weak point when requests are recorded late or twice, overdue work is hard
        to spot and answering a simple question means searching several inboxes. Check first whether software you already
        pay for can handle repairs.
      </p>

      <ArticlePanel title="The agency in this article is made up">
        <p>
          It is not a client, and its details are invented to show the questions I would ask. This article is about
          organising work. It does not cover legal or regulatory duties, which depend on where a property is and the
          agreements involved. Take suitable professional advice on those.
        </p>
      </ArticlePanel>

      <h2>The example: an independent lettings agency</h2>
      <p>
        A small independent agency manages residential property for a number of landlords. Tenants report repairs by
        phone, email and messaging apps. A property manager then types each one into a shared maintenance spreadsheet.
        Contractors are contacted by phone or email.
      </p>

      <h3>The landlord asks for an update</h3>
      <p>
        On Thursday a landlord asks what is happening about a leak reported last week. The spreadsheet says
        &ldquo;contractor contacted&rdquo;. The property manager searches their email, finds the first message to the
        plumber, then asks a colleague to check for a reply. The tenant mentioned a visit time in a text. Nobody has
        recorded whether the visit happened.
      </p>
      <p>
        Much of the information existed. It was not attached to the repair, and the record did not show the next action,
        who owned it or by when.
      </p>

      <h3>An example maintenance spreadsheet</h3>
      <p>This is an illustration with made-up property references and contractors.</p>
      <ArticleTable
        caption="Illustrative maintenance tracking spreadsheet with fictional data"
        head={['Property', 'Reported issue', 'Date reported', 'Assigned contractor', 'Priority', 'Current status']}
        rows={[
          ['Property\u00a0014', 'Leak under kitchen sink', '4 March', 'Contractor A', 'High', 'Contractor contacted'],
          ['Property\u00a0027', 'Boiler losing pressure', '6 March', 'Blank', 'High', 'Open'],
          ['Property\u00a0031', 'Broken window latch', '19 February', 'Contractor C', 'Medium', 'Waiting'],
          ['Property\u00a0042', 'Extractor fan noisy', '25 February', 'Contractor B', 'Low', 'Done?'],
          ['Prop. 14', 'Water under sink', '5 March', 'Contractor A', 'Blank', 'Booked'],
        ]}
      />
      <p>
        The first and last rows may be the same leak recorded twice. &ldquo;Waiting&rdquo; does not say for whom, and
        there is no column for the next action or its date, so the sheet cannot show that a repair is overdue.
      </p>

      <h2>Where the process usually needs attention</h2>

      <h3>Recording new repair requests</h3>
      <p>
        Tenants can keep using the routes that suit them, as long as every request reaches one record promptly. Decide
        what must be captured: the property, the problem, how and when it was reported, photographs where useful, access
        details and a priority set using your own agreed rules.
      </p>

      <h3>Assigning responsibility</h3>
      <p>
        Give each open repair one named owner at the agency, even when a contractor is doing the work, and decide how it
        is handed over when that person is away.
      </p>

      <h3>Coordinating contractors</h3>
      <p>
        Record who was asked, when, whether they accepted and when they plan to attend. An instruction sent is not an
        instruction accepted.
      </p>

      <h3>Tracking outstanding and overdue work</h3>
      <p>
        Give every open repair a next action and a date for it. Overdue then has a clear meaning. Without it, a forgotten
        repair and one that is properly waiting for a part can look the same.
      </p>

      <h3>Updating tenants and landlords</h3>
      <p>
        Agree which events trigger an update, who sends it and what it says. Some can be automated. Updates involving
        cost, delay or a difficult conversation are usually better reviewed by a person.
      </p>

      <h3>Keeping accurate records and seeing the whole picture</h3>
      <p>
        Keep messages, quotes, photographs and notes with the repair, or linked to it. Then test whether you can quickly
        answer what is open, what is overdue, what is waiting for a landlord&rsquo;s decision and which contractors have
        work outstanding.
      </p>

      <ProcessDiagram
        title="A repair from first report to completion"
        steps={[
          { name: 'Report received', body: 'By phone, email, message or form.', risk: 'it stays in someone’s inbox or notebook.' },
          { name: 'Recorded once', body: 'One record with the property, problem and priority.', risk: 'it is entered late, or twice.' },
          { name: 'Owner assigned', body: 'A named person at the agency is responsible.', risk: 'several people assume someone else has it.' },
          { name: 'Approval where needed', body: 'Agreed according to your arrangement with the landlord.', risk: 'the request waits and nobody follows it up.' },
          { name: 'Contractor confirmed', body: 'Asked, accepted and a visit arranged.', risk: 'a message sent is treated as accepted.' },
          { name: 'Work and updates', body: 'Progress recorded; tenant and landlord kept informed.', risk: 'updates are given by phone and never recorded.' },
          { name: 'Checked and closed', body: 'Completion confirmed, with notes and any invoice linked.', risk: 'it is marked done before anyone has checked.' },
        ]}
        note="A general illustration. Your own steps, approvals and priorities may differ."
      />

      <h2>How a business analyst would investigate</h2>
      <ol>
        <li>Follow several recent repairs from first report to closure, including one that went badly.</li>
        <li>Note every place information was held and every time it was typed again.</li>
        <li>Ask property managers, whoever answers the phone and whoever pays invoices what they need to see.</li>
        <li>Where appropriate, ask contractors how they prefer to receive and confirm work.</li>
        <li>Check what your property management, email and accounting software can already do.</li>
        <li>Separate missing rules from missing software features.</li>
        <li>Agree what the process must do, then compare each option against that list.</li>
      </ol>

      <h2>Comparing the options</h2>

      <h3>Improve the maintenance spreadsheet</h3>
      <p>
        Add an owner, next action and action date. Use fixed statuses, one reference per repair and a view of overdue
        items. Agree that requests are entered when received. This can work well with a modest volume and a team that
        keeps it current. It will not pull messages into the record by itself.
      </p>

      <h3>Use established property management software</h3>
      <p>
        Many property management products include maintenance features, though what they cover differs. If you already use
        one, ask the supplier to show a repair from report to invoice, including a landlord update, before looking
        elsewhere. This is worth serious consideration when maintenance needs to sit beside property, tenancy and accounts
        information.
      </p>

      <h3>Connect existing systems</h3>
      <p>
        If separate tools each work well, a connection might create a repair record from a form, attach correspondence or
        pass invoice details to accounts. It depends on what each product allows. See{' '}
        <Link href="/services/software-integrations">software integrations</Link>.
      </p>

      <h3>Add automated notifications and status updates</h3>
      <p>
        Reminders for overdue actions and acknowledgements to tenants can reduce chasing. They are only as accurate as the
        status behind them. An automatic message saying work is booked, when it is not, makes matters worse.
      </p>

      <h3>Develop a custom maintenance tool</h3>
      <p>
        This is worth investigating only when suitable products have been examined and cannot support something important
        about how you work, the volume or risk justifies the cost and someone will own hosting, security, changes and
        support.
      </p>

      <h2>How to choose between them</h2>
      <ArticleTable
        caption="Questions for comparing maintenance management options"
        head={['Question to ask of each option', 'Why it matters']}
        rows={[
          ['Does every open repair have an owner, next action and date?', 'This shows what needs attention'],
          ['How much will be typed more than once?', 'Repeated entry causes delay and differences'],
          ['Will the team really use it?', 'A tool that is bypassed gives a false picture'],
          ['Can correspondence and photographs be found from the repair?', 'This affects how quickly you can answer questions'],
          ['Who can see tenant and landlord information?', 'Access should match what each person needs'],
          ['What does it cost to start, run and leave?', 'Subscriptions, upkeep and data export all count'],
          ['How will work continue if it is unavailable?', 'Urgent repairs still need handling'],
        ]}
      />
      <p>
        The most advanced option is not automatically the best one. Choose the simplest approach that answers these
        questions reliably. My{' '}
        <Link href="/blog/automate-or-replace-business-spreadsheets">guide to automating or replacing a spreadsheet</Link>{' '}
        gives a way to narrow it down.
      </p>

      <h2>Getting a second view</h2>
      <p>
        I have not published a lettings or property maintenance case study. I can look at how repairs move through your
        agency and help you judge whether the answer is a better process, a feature you already have or something else.
        Read about{' '}
        <Link href="/services/spreadsheet-replacement">how I approach spreadsheet-based processes</Link> or{' '}
        <Link href={contactHref('spreadsheet-property')}>send me a message</Link>.
      </p>
      </>
    </ArticleShell>
  )
}
