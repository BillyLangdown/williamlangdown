import Link from 'next/link'
import ArticleShell from '@/components/article/ArticleShell'
import { ArticleTable } from '@/components/article/blocks'
import { currentPrice, formatPrice, introOffers } from '@/lib/servicePricing'
import { getGuide } from '@/lib/guides'
import { articleSettings } from '@/lib/article/settings'
import { absoluteUrl, contactHref } from '@/lib/site'
import type { Metadata } from 'next'

const guide = getGuide('when-should-a-business-replace-spreadsheets-with-custom-software')!
const url = `https://williamlangdown.com/blog/${guide.slug}`

const { metaTitle, metaDescription } = articleSettings(guide.slug)
const title = metaTitle ?? `${guide.title} | William Langdown`
const description = metaDescription ?? guide.description

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: 'William Langdown',
    locale: 'en_GB',
    type: 'article',
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
    authors: ['William Langdown'],
    images: [{ url: absoluteUrl(guide.cover.src), width: guide.cover.width, height: guide.cover.height }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [absoluteUrl(guide.cover.src)] },
}

export const revalidate = 3600

const COST_ARTICLE = 'cost-of-replacing-spreadsheets-with-custom-software'
const AUTOMATE_ARTICLE = 'automate-or-replace-business-spreadsheets'
const CLEANING_ARTICLE = 'cleaning-staff-scheduling-spreadsheets'
const PROPERTY_ARTICLE = 'excel-vs-property-maintenance-software'

const offer = introOffers.systemsReview
const reviewPrice = formatPrice(currentPrice(offer))

export default function Page() {
  return (
    <ArticleShell guide={guide}>
      <>
      <h2>The short answer</h2>
      <p>
        Replace a spreadsheet when working around its limits clearly costs more than the alternative, and when simpler
        fixes have been tried or ruled out. Many spreadsheets should stay. Others need a tidier structure, a connection
        to another system or some of the work around them automated. Replacement, whether with an established product or
        custom software, is one option among several.
      </p>

      <h2>Why spreadsheets are often the right place to start</h2>
      <p>
        A spreadsheet lets you work out what a process needs while you are still learning it. You can add a column on
        Monday and remove it on Friday, without a supplier, a project or a budget. Most teams already know how to use
        one.
      </p>
      <p>It is usually still the right tool when:</p>
      <ul>
        <li>One or two people maintain it.</li>
        <li>The structure rarely changes.</li>
        <li>Nothing else depends on it to run.</li>
        <li>Mistakes are easy to spot and cheap to fix.</li>
        <li>It is for analysis or planning, rather than a record the business relies on.</li>
      </ul>
      <p>Replacing a spreadsheet that works can create more work than it saves.</p>

      <h2>Signs a spreadsheet process is becoming unsuitable</h2>
      <p>
        One sign on its own may only call for a small fix. Several together, in a process you depend on, are worth
        investigating.
      </p>

      <h3>Multiple users, duplicate records and conflicting versions</h3>
      <p>
        People ask which copy is the latest, the same customer appears twice, or someone overwrites a change. Editing
        together can help. In Excel,{' '}
        <a href="https://support.microsoft.com/en-us/office/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring-7152aa8b-b791-414c-a3bb-3024e46fb104" target="_blank" rel="noopener noreferrer">
          Microsoft&rsquo;s co-authoring guidance
        </a>{' '}
        says it needs a Microsoft 365 subscription, a supported file type and the workbook saved to OneDrive or a
        SharePoint Online library. If your team still emails copies around, moving to one shared file may solve more than
        you expect. It will not stop two people recording the same thing in different ways.
      </p>

      <h3>Manual data entry and scattered information</h3>
      <p>
        An enquiry arrives by email, gets typed into the sheet, then typed again into the accounts or booking system.
        Notes about the same job sit in a message thread and on someone&rsquo;s phone. Each copy is a chance for a
        mistake, and nobody can see the whole picture in one place.
      </p>

      <h3>Limited reporting and visibility</h3>
      <p>
        Simple questions take an afternoon: what is overdue, who is waiting, what changed this week. If someone has to
        rebuild a report by hand each time, decisions are made on information that is already old.
      </p>

      <h3>Security, permissions and accountability</h3>
      <p>
        Some people need to see part of the information and not the rest. You may need to know who changed a figure and
        when. A file stored in OneDrive or SharePoint has{' '}
        <a href="https://support.microsoft.com/en-us/office/collab-files/view-previous-versions-of-office-files" target="_blank" rel="noopener noreferrer">
          version history
        </a>{' '}
        that helps you return to an earlier copy, but that is not the same as rules about who may change what. Do not
        rely on a protected tab to keep information private. Microsoft states that{' '}
        <a href="https://support.microsoft.com/en-us/excel/protect-a-worksheet" target="_blank" rel="noopener noreferrer">
          worksheet protection
        </a>{' '}
        &ldquo;isn&rsquo;t intended as a security feature&rdquo;. It stops people editing locked cells.
      </p>

      <h2>What a spreadsheet really costs to maintain</h2>
      <p>The file may cost nothing extra. The work around it can be considerable:</p>
      <ul>
        <li>Copying information in and out.</li>
        <li>Checking, correcting and chasing missing updates.</li>
        <li>Rebuilding reports and repairing formulas.</li>
        <li>Relying on the one person who understands how it works.</li>
        <li>Dealing with what happens when the information is wrong, such as a missed visit or a late reply.</li>
      </ul>
      <p>
        Estimate this from your own work. Note how long these tasks take over a few typical weeks. The{' '}
        <Link href={`/blog/${COST_ARTICLE}`}>guide to the cost of replacing spreadsheets</Link> shows how to compare
        that time with the cost of each option, and why recovered time is not the same as saved cash.
      </p>

      <h2>When improving the spreadsheet is enough</h2>
      <p>Try the smaller changes first when the information itself is simple and the trouble is how it is used:</p>
      <ul>
        <li>Keep one shared copy, stored where everyone can reach it.</li>
        <li>Give each row one meaning and each column one kind of information.</li>
        <li>Use drop-down lists and checks so entries are consistent.</li>
        <li>Give every open item an owner, a status and a next date.</li>
        <li>Write down how the sheet should be updated, and who looks after it.</li>
      </ul>
      <p>
        If the sheet is sound but people repeat the same steps around it, such as sending reminders or copying details,
        automating those steps may be enough. If the same information is typed into two systems,{' '}
        <Link href="/services/software-integrations">connecting them</Link> may remove most of the problem. The guide to{' '}
        <Link href={`/blog/${AUTOMATE_ARTICLE}`}>automating or replacing a spreadsheet</Link> works through that choice.
      </p>

      <h2>Custom software vs spreadsheets</h2>
      <p>Neither is better in general. They are good at different things.</p>
      <ArticleTable
        caption="Spreadsheets compared with a custom internal tool"
        head={['Consideration', 'Spreadsheet', 'Custom internal tool']}
        rows={[
          ['Getting started', 'Quick, with software you probably already have', 'Needs scoping, building and testing first'],
          ['Changing it', 'Easy for anyone with access to change', 'Changes are made deliberately, usually by a developer'],
          ['Several users', 'Gets harder to control as more people edit', 'Can be designed around roles and who may change what'],
          ['Rules and approvals', 'Mostly rely on people following them', 'Can be built into the process'],
          ['Running it', 'Little to maintain, though someone still has to', 'Hosting, backups, security updates and occasional changes'],
        ]}
      />

      <h2>Custom software or an existing product?</h2>
      <p>
        Before building anything, check whether a product already does the job. Established software for your kind of
        work often includes things that are expensive to recreate, such as mobile access, user permissions and support.
        A custom tool is not automatically the better answer.
      </p>
      <ul>
        <li>
          <strong>Buy established software</strong> when your process is common, a product fits it without awkward
          workarounds and the ongoing price is reasonable for what it replaces.
        </li>
        <li>
          <strong>Extend or connect</strong> when your current software mostly fits and only needs extra fields, an add-on
          or a link to another system.
        </li>
        <li>
          <strong>Investigate custom software</strong> when the process is specific to your business, products have been
          checked and fall short in ways that matter, the work happens often and someone will own the result.
        </li>
      </ul>

      <h2>When to replace spreadsheets with software</h2>
      <p>Replacement starts to make sense when several of these remain true after the smaller fixes:</p>
      <ul>
        <li>Several people edit the same records and still overwrite or duplicate each other&rsquo;s work.</li>
        <li>Different people need different access.</li>
        <li>You need a dependable record of who changed what.</li>
        <li>The work has stages, approvals or deadlines that the sheet cannot enforce.</li>
        <li>Staff need to update it reliably from a phone while doing other work.</li>
        <li>Errors have cost money, time or a customer&rsquo;s trust.</li>
      </ul>
      <p>
        How this looks depends on the work. See the examples for{' '}
        <Link href={`/blog/${CLEANING_ARTICLE}`}>cleaning company staff scheduling</Link> and{' '}
        <Link href={`/blog/${PROPERTY_ARTICLE}`}>property maintenance and repairs</Link>.
      </p>

      <h2>A self-assessment for your own spreadsheet</h2>
      <p>
        Choose one spreadsheet that supports one process. Answer each question honestly, ideally with someone else who
        uses it.
      </p>
      <ArticleTable
        caption="Self-assessment questions and what a yes answer suggests"
        head={['Question', 'If yes, this suggests']}
        rows={[
          ['Is it unclear who should update it, or by when?', 'A process and ownership problem. Software alone will not fix it'],
          ['Are there several copies, or entries recorded in different ways?', 'Start with one shared copy and consistent entries'],
          ['Is the same information typed somewhere else as well?', 'Look at connecting the two places'],
          ['Do people repeat the same reminders, messages or reports around it?', 'Look at automating those steps'],
          ['Do different people need to see or change different things?', 'Check what established software offers for permissions'],
          ['Must changes be traceable, with approvals that cannot be skipped?', 'A system designed for that process is worth investigating'],
          ['Has a product for your type of work been tried or properly shown to you?', 'If not, do that before considering a custom build'],
          ['Would the business struggle if the person who understands the file were away?', 'Document it now, whatever you decide'],
        ]}
      />
      <p>
        There is no score, because one serious answer can matter more than several minor ones. Ask which answers cause
        harm today, how often, and what each would cost you if it went wrong.
      </p>

      <h2>How to assess the transition</h2>
      <ol>
        <li>Write down what the spreadsheet is used for, who uses it and what depends on it.</li>
        <li>Watch the process happen, including the awkward cases.</li>
        <li>Separate problems with the file from problems with the process or communication.</li>
        <li>Agree what a better version must do before looking at products.</li>
        <li>Compare options on cost to start, cost to run, disruption and who will look after them.</li>
        <li>Try the preferred option with a small part of the work before committing to all of it.</li>
      </ol>
      <p>Moving data to anything else also needs care:</p>
      <ul>
        <li>
          <strong>Clean it first.</strong> Duplicates, inconsistent spellings and free text need decisions before they go
          into a stricter structure.
        </li>
        <li>
          <strong>Run both for a short while.</strong> Compare results before relying on the new system, and decide which
          one is correct if they differ.
        </li>
        <li>
          <strong>Plan backups and access.</strong> Decide where the data lives, who can see it and how it is restored.
        </li>
        <li>
          <strong>Keep a way back.</strong> Make sure you can export your records in a usable form.
        </li>
      </ul>

      <h2>Who can help assess and replace a spreadsheet?</h2>
      <p>It depends on what you already know:</p>
      <ul>
        <li>If you know which product you want, its supplier or an implementation partner may be all you need.</li>
        <li>
          If you know a tool has to be built, you need a developer who will agree the scope, move your data carefully and
          explain how it will be looked after.
        </li>
        <li>
          If you are not sure what needs to change, start with someone who will examine the process before recommending
          technology, and who is willing to recommend keeping the spreadsheet.
        </li>
      </ul>
      <p>
        I help with the second and third. My{' '}
        <Link href="/services/spreadsheet-replacement">spreadsheet replacement page</Link> explains how I approach it. A{' '}
        <Link href="/services/business-systems-review">business systems review</Link> looks at one agreed system or
        workflow and ends in a prioritised improvement report. It is currently {reviewPrice}
        {offer.active && ` (normally ${formatPrice(offer.standardPrice)})`}. If you proceed with implementation following
        the review, I&rsquo;ll credit the review fee towards a project commissioned within 60 days.
      </p>

      <h2>Common questions</h2>

      <h3>How do I replace the manual spreadsheet workflows running my business with a custom internal tool?</h3>
      <p>
        Start with one workflow. Map how it works now, including the exceptions, then decide what the first version must
        do. Check that no existing product does it well enough. Build the smallest useful version, move a sample of your
        data, run it alongside the spreadsheet for a short period and only then extend it.
      </p>

      <h3>What is the most cost-effective way to replace spreadsheets with a real internal tool?</h3>
      <p>
        Often it is not replacing everything. Fix the part causing the trouble first, use features you already pay for
        where they are good enough, and keep the first version small. Compare the cost of building and running a tool
        with an existing product&rsquo;s price over several years.
      </p>

      <h3>What software suits a business that has outgrown vendor and supplier spreadsheets?</h3>
      <p>
        If the spreadsheets track suppliers, purchasing or stock, look first at products made for that job, including
        anything your accounting or stock software already offers. A custom tool is worth considering only where those
        cannot follow how you actually work.
      </p>

      <h3>Who should we hire to replace our spreadsheet-based workflows?</h3>
      <p>
        Choose someone who asks about the process before proposing a product, will say when to keep what you have,
        explains what you will own and who will maintain it, and can describe how your data will be moved and checked.
      </p>

      <h3>What do you gain by replacing spreadsheets with software?</h3>
      <p>
        Potential gains include entering information once, clearer responsibility, controlled access and a history of
        changes. How much that is worth depends on how often the work happens and what goes wrong today, so estimate it
        from your own process rather than a general figure.
      </p>

      <h3>What platforms should I consider for replacing spreadsheet workflows?</h3>
      <p>
        There are four broad options: features in software you already use, an established product for that type of work,
        a low-code database or app builder, and custom software. Check how each one handles access, exporting your data,
        connections to your other tools and ongoing cost.
      </p>

      <h2>Next steps</h2>
      <p>
        If you are unsure whether to replace a spreadsheet or change how it is used, you do not need to choose a solution
        before talking to me. See{' '}
        <Link href="/services/spreadsheet-replacement">how I help businesses that have outgrown spreadsheets</Link>, or{' '}
        <Link href={contactHref('spreadsheet-guide')}>send me a message</Link>. If a tool does need building, the{' '}
        <Link href="/services/custom-software">custom software and internal tools</Link> page explains how that is scoped.
      </p>
      </>
    </ArticleShell>
  )
}
