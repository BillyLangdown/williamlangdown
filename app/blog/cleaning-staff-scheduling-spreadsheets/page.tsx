import Link from 'next/link'
import ArticleShell from '@/components/article/ArticleShell'
import { ArticlePanel, ArticleTable } from '@/components/article/blocks'
import { getGuide } from '@/lib/guides'
import { guideMetadata } from '@/lib/article/guideMetadata'
import { contactHref } from '@/lib/site'

const guide = getGuide('cleaning-staff-scheduling-spreadsheets')!
export const metadata = guideMetadata(guide)
export const revalidate = 3600

export default function Page() {
  return (
    <ArticleShell guide={guide}>
      <>
      <h2>The short answer</h2>
      <p>
        Replace your staff scheduling spreadsheet when, even with a clear process, your team cannot reliably see which
        visits need cover, who has accepted them and whether they happened. If nobody owns those steps, new software will
        not fix that by itself. Sort out the process first, then judge whether the spreadsheet can support it.
      </p>

      <ArticlePanel title="The example in this article is made up">
        <p>
          The company below is fictional and is not a client. It shows how I would look at the problem. Its figures are
          assumptions, not measurements.
        </p>
      </ArticlePanel>

      <h2>The example: a commercial cleaning company</h2>
      <p>
        The company employs about 25 people who clean offices and other business premises across several client sites.
        Two supervisors look after the teams. The weekly schedule is a spreadsheet. When something changes at short
        notice, they use phone calls, text messages and a group chat.
      </p>

      <h3>What happens when someone calls in sick</h3>
      <ol>
        <li>At 6.10am a cleaner texts one supervisor to say they cannot work today.</li>
        <li>The supervisor opens the schedule to find which visits that affects. One is due at 7.00am.</li>
        <li>They message the group chat and ring two people who might be free.</li>
        <li>The other supervisor, who has not seen the text, hears about it from the chat and rings one of the same people.</li>
        <li>Someone agrees by phone. The supervisor is driving, so the spreadsheet is not updated yet.</li>
        <li>
          At 7.15am the client asks whether anyone is coming. The office checks the spreadsheet, which still shows the
          absent cleaner.
        </li>
      </ol>

      <h3>What the spreadsheet shows</h3>
      <p>
        This is part of the schedule later that morning. It is an illustration with made-up names and sites, not a real
        company&rsquo;s records.
      </p>
      <ArticleTable
        caption="Illustrative staff cover spreadsheet with fictional data"
        head={['Employee', 'Site', 'Scheduled shift', 'Replacement', 'Confirmed', 'Status']}
        rows={[
          ['Employee\u00a0A', 'Office, Site 1', '07:00 to 09:00', 'Employee D?', 'Not recorded', 'Sick'],
          ['Employee\u00a0B', 'Clinic, Site 4', '17:30 to 19:30', 'Not needed', 'Not needed', 'As planned'],
          ['Employee\u00a0C', 'Warehouse, Site 7', '06:00 to 08:00', 'Employee E', 'Yes, by whom?', 'Covered'],
          ['Employee\u00a0D', 'Office, Site 2', '06:00 to 08:00', 'Blank', 'Blank', 'As planned'],
          ['Employee\u00a0F', 'School, Site 9', '16:00 to 19:00', 'Asked G and H', 'Waiting', 'Cover'],
        ]}
      />
      <p>
        The sheet raises questions it cannot answer. Employee D may be covering Site 1 at 07:00 while already scheduled
        at Site 2 until 08:00. &ldquo;Cover&rdquo; could mean needed or arranged. A question mark after a name could mean
        asked, offered or assumed.
      </p>

      <h2>How I would investigate it</h2>
      <p>
        I would start with what actually happens, before suggesting any tool. That means talking to the people who report,
        arrange and receive cover, watching it being done where possible and tracing a few recent absences from the first
        message to the end of the visit.
      </p>

      <h3>How the current process works</h3>
      <p>
        Write down each step, who does it and where it is recorded. The written version and the real one can differ,
        particularly early in the morning.
      </p>

      <h3>Where responsibility becomes unclear</h3>
      <p>
        With two supervisors, who takes an absence reported to only one of them? Who is allowed to offer extra hours? Who
        tells the client, and when? If the answer is &ldquo;whoever sees it first&rdquo;, two people may act, or nobody.
      </p>

      <h3>How changes are communicated</h3>
      <p>
        List every route an absence can arrive by and every place a change is announced. A replacement may need a site
        address, access instructions and a start time, and each could currently reach them separately.
      </p>

      <h3>Whether everyone can see accurate information</h3>
      <p>
        Can a supervisor update the schedule quickly from a phone, between visits? Does the office see that update? If
        updating is awkward it will happen later, and the schedule will describe the plan and not the day.
      </p>

      <h3>How cover is confirmed</h3>
      <p>
        Asked, accepted and attended are three different things. Decide how each is recorded, who checks that the
        replacement arrived and what happens if nobody has accepted by a set time.
      </p>

      <h3>What it could mean for the client</h3>
      <p>
        A late or missed clean, or a client having to ask whether anyone is coming, can affect how reliable you seem.
        Check your own complaints and messages to see whether this happens, and how often.
      </p>

      <h3>Is the problem the spreadsheet, the communication or the process?</h3>
      <ArticleTable
        caption="Telling apart problems with the process, communication and spreadsheet"
        head={['What you notice', 'More likely a problem with', 'Why']}
        rows={[
          ['Two supervisors arrange the same cover', 'Process', 'No single owner for each absence'],
          ['Absences are missed in a busy group chat', 'Communication', 'There is no one route for reporting'],
          ['The schedule is only correct by the end of the day', 'Process and tool', 'Updating is nobody’s job, or awkward on a phone'],
          ['Overlapping shifts are not noticed', 'Spreadsheet', 'Nothing in the sheet checks for them'],
          ['People work from old versions', 'Spreadsheet and communication', 'Copies are sent round instead of one live record'],
        ]}
      />

      <h2>How much management time could it take?</h2>
      <p>
        This calculation uses made-up inputs to show the method. Amounts are in pounds sterling (GBP). Replace every
        figure with your own.
      </p>
      <ArticleTable
        caption="Assumptions for the illustrative annual cost of arranging cover"
        head={['Assumption', 'Example figure']}
        rows={[
          ['Short-notice changes needing cover each week', '10'],
          ['Management time on each, including messages and updates', '30 minutes'],
          ['Working weeks a year', '48'],
          ['Cost of an hour of management time', '£20'],
        ]}
      />
      <p>
        10 changes &times; 30 minutes is 5 hours a week. Over 48 weeks that is <strong>240 hours a year</strong>. At £20 an
        hour, that time is worth about <strong>£4,800 a year</strong>.
      </p>
      <p>
        No process removes all of it, because someone still has to find cover. If better arrangements saved between a
        quarter and a half, that would free 60 to 120 hours, worth about £1,200 to £2,400. This is time that could be used
        elsewhere. It is not cash saved unless your costs actually fall, for example through less paid overtime.
      </p>
      <p>
        The result depends heavily on the inputs. With 5 changes a week at 15 minutes each, the yearly total is 60 hours,
        or £1,200. With 15 changes at 45 minutes, it is 540 hours, or £10,800. Measure a few typical weeks before deciding
        what is worth spending. The calculation leaves out missed visits, rework and client relationships.
      </p>

      <h2>Three realistic options</h2>

      <h3>1. Improve the spreadsheet and the process around it</h3>
      <ul>
        <li>One route for reporting absence, with a named person responsible each morning.</li>
        <li>One live schedule, with fixed statuses such as needs cover, asked, accepted and attended.</li>
        <li>A record of who accepted and when, and a check that highlights overlapping shifts.</li>
        <li>An agreed time at which an unconfirmed visit is escalated and the client is told.</li>
      </ul>
      <p>
        <strong>May suit you if</strong> the number of changes is manageable, one or two people coordinate them and they
        can keep the sheet current. Avoid recording why someone is ill in a widely shared schedule. People arranging cover
        usually need to know that someone is away, not the reason.
      </p>

      <h3>2. Use scheduling or workforce management software</h3>
      <p>
        Products made for shift-based or cleaning businesses may include staff availability, offering open shifts, mobile
        updates and attendance records. What is included varies, so ask each supplier to show your sick-call example from
        start to finish.
      </p>
      <p>
        <strong>May suit you if</strong> your needs are common to similar businesses, staff will use it on their phones and
        the ongoing price is comfortable. Check data export, access rights, any link to payroll and what setup involves.
      </p>

      <h3>3. Connect existing tools, or build a small internal app</h3>
      <p>
        If your tools mostly work, automation might create a cover record from an absence form, alert the person on duty
        and flag a visit nobody has accepted. A small internal app could hold the whole cover process where your rules are
        unusual.
      </p>
      <p>
        <strong>May suit you if</strong> suitable products have been demonstrated and cannot handle something that matters,
        your software can connect, the time or risk involved justifies the cost and someone will own the result. Anything
        built needs testing, support and a way to carry on when it fails.
      </p>

      <ArticleTable
        caption="Comparison of three ways to improve cleaning staff scheduling"
        head={['Consideration', 'Improve what you have', 'Scheduling software', 'Automation or internal app']}
        rows={[
          ['Effort to start', 'Usually lowest', 'Setup, data and training', 'Scoping, building, testing and training'],
          ['Ongoing cost', 'Mostly your time', 'Usually a subscription', 'Hosting or platform fees and upkeep'],
          ['Fit with your rules', 'As good as people follow it', 'As good as the product allows', 'Built around agreed rules'],
          ['Main risk', 'Habits slip on busy days', 'Staff do not use it', 'Cost, and reliance on whoever maintains it'],
        ]}
      />
      <p>
        My guide to{' '}
        <Link href="/blog/automate-or-replace-business-spreadsheets">whether to automate or replace a spreadsheet</Link>{' '}
        explains this choice in more detail.
      </p>

      <h2>A checklist for your own scheduling process</h2>
      <p>Take your last five short-notice absences and ask these questions about each one.</p>
      <ol>
        <li>Was it reported through the agreed route?</li>
        <li>Was one person clearly responsible for arranging cover?</li>
        <li>Could that person see who was available and suitable for the site?</li>
        <li>Was anyone contacted twice about the same visit?</li>
        <li>Is there a record of who accepted, and when?</li>
        <li>Did someone confirm that the replacement arrived?</li>
        <li>If the client needed telling, did they hear before they had to ask?</li>
        <li>Was the schedule correct by the time the visit started?</li>
        <li>How long did managing it take?</li>
        <li>Could someone else have handled it if that person had been away?</li>
      </ol>
      <p>
        Where the same question keeps getting a poor answer, start there. For the wider decision, read{' '}
        <Link href="/blog/when-should-a-business-replace-spreadsheets-with-custom-software">
          when a business should replace spreadsheets
        </Link>
        .
      </p>

      <h2>Getting a second view</h2>
      <p>
        I have not published a cleaning industry case study. What I can offer is a structured look at how cover works in
        your business and an honest view of which option is worth investigating. You can read about{' '}
        <Link href="/services/spreadsheet-replacement">how I approach spreadsheet-based processes</Link> or{' '}
        <Link href={contactHref('spreadsheet-cleaning')}>send me a message</Link>.
      </p>
      </>
    </ArticleShell>
  )
}
