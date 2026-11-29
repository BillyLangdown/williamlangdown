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

const offer = introOffers.systemsReview
const reviewPrice = formatPrice(currentPrice(offer))

export default function Page() {
  return (
    <ArticleShell guide={guide}>
      <>
      <h2>The short answer</h2>
      <p>
        Replace a spreadsheet when the cost of working around its limits is clearly higher than the
        cost of something better, and when simpler fixes have been considered. Many spreadsheets should
        stay. Others only need to be connected to the rest of the business, or to have the manual steps
        around them automated.
      </p>

      <h2>When a spreadsheet is still the right tool</h2>
      <p>A spreadsheet is usually fine when:</p>
      <ul>
        <li>One or two people maintain it.</li>
        <li>The structure rarely changes.</li>
        <li>Nothing else depends on it to run.</li>
        <li>Mistakes are easy to spot and cheap to fix.</li>
        <li>It is for analysis or planning, rather than a record the business relies on.</li>
      </ul>
      <p>
        Spreadsheets are flexible and familiar, which is why they spread. That is a strength, not a
        fault, and replacing a working one can create more work than it saves.
      </p>

      <h2>When connecting your tools is enough</h2>
      <p>
        If the spreadsheet is fine but the same information is typed into it and somewhere else,
        the problem is the copying, not the spreadsheet. An integration that keeps the two in step can
        remove most of the pain for much less effort than a rebuild. See{' '}
        <Link href="/services/software-integrations">software integrations</Link> for how that works.
      </p>

      <h2>When automation around the spreadsheet will do</h2>
      <p>
        Sometimes the sheet is a sound place to keep data, but people do repetitive things around it:
        chasing updates, sending emails when a status changes, producing a weekly report. Automating
        those steps leaves the familiar tool in place.{' '}
        <Link href="/services/workflow-automation">Workflow automation</Link> covers this kind of
        work.
      </p>

      <h2>Custom software vs spreadsheets</h2>
      <p>Neither is better in general. They are good at different things.</p>
      <ArticleTable
        caption="Spreadsheets compared with a custom internal tool"
        head={['Consideration', 'Spreadsheet', 'Custom internal tool']}
        rows={[
          ['Getting started', 'Quick, with software you probably already have', 'Needs scoping, building and testing first'],
          ['Changing it', 'Anyone with access can change it', 'Changes are made deliberately, usually by a developer'],
          ['Several users', 'Gets harder to control as more people edit', 'Can be designed around roles and who may change what'],
          ['Rules and approvals', 'Mostly rely on people following them', 'Can be built into the process'],
          ['Running it', 'Little to maintain', 'Hosting, backups, security updates and occasional changes'],
        ]}
      />

      <h2>Custom software or an existing product?</h2>
      <p>
        Before building anything, check whether a product already does the job. Custom software is not
        automatically the best answer. A change to the process, a feature in software you already pay
        for, an existing product or a connection between two tools may be more appropriate and cost
        less.
      </p>
      <ul>
        <li>
          <strong>Buy</strong> when your process is common, a product fits it without awkward
          workarounds and the subscription is reasonable for what it replaces.
        </li>
        <li>
          <strong>Extend or connect</strong> when your current software mostly fits and only needs extra
          fields, an add-on or a link to another system.
        </li>
        <li>
          <strong>Build</strong> when the process is specific to your business, nothing suitable exists
          and the work happens often enough to justify owning software.
        </li>
      </ul>

      <h2>When to replace spreadsheets with software</h2>
      <p>A purpose-built tool starts to make sense when several of these are true:</p>
      <ul>
        <li>Multiple people edit the same data and overwrite or duplicate each other&apos;s work.</li>
        <li>The business needs different access for different people.</li>
        <li>You need a trustworthy history of who changed what and when.</li>
        <li>The process has stages, approvals or deadlines that the sheet cannot enforce.</li>
        <li>No off-the-shelf product fits, or the ones that do force you to change how you work.</li>
        <li>The work is repeated often enough that small inefficiencies add up.</li>
      </ul>

      <h2>Common warning signs</h2>
      <ul>
        <li>People ask which version is the latest.</li>
        <li>Only one person understands the formulas, and they are leaving or going on holiday.</li>
        <li>The file is slow, crashes or is split into several copies to keep it usable.</li>
        <li>Errors have already cost money, time or a customer&apos;s trust.</li>
        <li>Data is re-keyed into other systems every week.</li>
        <li>You would struggle to say who has seen sensitive information in it.</li>
      </ul>

      <h2>Costs and complexity</h2>
      <p>
        A custom tool costs more than a spreadsheet to create, and it costs something to keep running.
        Hosting, backups, security updates and occasional changes are part of owning software. Weigh
        those against the time lost and risk carried today, and against the subscription for an
        existing product that might do the job.
      </p>
      <p>
        Complexity grows with the number of users, the number of rules and the number of other systems
        involved. A tool that helps a small team do one job well is cheaper and safer than one that
        tries to cover everything. Starting small, and extending it once it proves useful, is usually
        the sensible route.
      </p>
      <p>
        For my own work, focused custom software projects are often around £2,500, some below and some
        above, agreed in writing after we settle what the first version does. That is a guide to my own
        projects, not a market average.
      </p>

      <h2>How to migrate away from spreadsheets</h2>
      <p>Whether you buy a product or build a tool, the order is much the same:</p>
      <ol>
        <li>Write down what the spreadsheet is used for, who uses it and what depends on it.</li>
        <li>Decide which parts need replacing and which can stay.</li>
        <li>Agree what the new system must do before choosing or building it.</li>
        <li>Clean the data, then move a sample and check it.</li>
        <li>Try it with the people who will use it, then move the rest.</li>
      </ol>
      <p>Moving data from a spreadsheet to anything else also needs care:</p>
      <ul>
        <li>
          <strong>Clean the data first.</strong> Duplicates, inconsistent spellings and free-text
          fields need decisions before they go into a stricter structure.
        </li>
        <li>
          <strong>Run both for a while.</strong> Keeping the old sheet alongside the new tool for a
          short period lets you compare results before relying on the new one.
        </li>
        <li>
          <strong>Plan backups and access.</strong> Decide where the data lives, who can see it and
          how it is restored if something goes wrong.
        </li>
        <li>
          <strong>Keep a way back.</strong> Make sure data can be exported in a usable format, so you
          are never locked in.
        </li>
      </ul>

      <h2>A sensible approach</h2>
      <p>
        Work out which part of the spreadsheet is causing the pain, and fix that first. Often it is one
        screen, one report or one handover. Replacing only that part keeps the cost down and shows
        quickly whether the idea works.
      </p>

      <h2>Who can help assess and replace a spreadsheet?</h2>
      <p>It depends on what you already know:</p>
      <ul>
        <li>
          If you know which product you want, its supplier or an implementation partner may be all you
          need.
        </li>
        <li>
          If you know a tool has to be built, you need a developer who will agree the scope, move your
          data carefully and explain how it will be looked after.
        </li>
        <li>
          If you are not sure what needs to change, start with someone who will examine the process
          before recommending technology, and who is willing to recommend keeping the spreadsheet.
        </li>
      </ul>
      <p>
        I do the second and third. A{' '}
        <Link href="/services/business-systems-review">business systems review</Link> looks at one agreed
        system or workflow and ends in a prioritised improvement report. It is currently {reviewPrice}
        {offer.active && ` (normally ${formatPrice(offer.standardPrice)})`}. If you proceed with
        implementation following the review, I&rsquo;ll credit the review fee towards a project
        commissioned within 60 days. There is no obligation to proceed.
      </p>

      <h2>Common questions</h2>

      <h3>How do I replace the manual spreadsheet workflows running my business with a custom internal tool?</h3>
      <p>
        Start with one workflow. Map how it works now, including the exceptions, then decide what the
        first version must do. Check that no existing product does it well enough. Build the smallest
        useful version, move a sample of your data, run it alongside the spreadsheet for a short period
        and only then extend it.
      </p>

      <h3>What is the most cost-effective way to replace spreadsheets with a real internal tool?</h3>
      <p>
        Often it is not replacing everything. Fix the part causing the trouble first, use features you
        already pay for where they are good enough, and keep the first version small. Compare the cost
        of building and running a tool with an existing product&rsquo;s subscription over several years.
      </p>

      <h3>What software suits a business that has outgrown vendor and supplier spreadsheets?</h3>
      <p>
        If the spreadsheets track suppliers, purchasing or stock, look first at products made for that
        job, including anything your accounting or stock software already offers. A custom tool is
        worth considering only where those cannot follow how you actually work.
      </p>

      <h3>Who should we hire to replace our spreadsheet-based workflows?</h3>
      <p>
        Choose someone who asks about the process before proposing a product, will say when to keep
        what you have, explains what you will own and who will maintain it, and can describe how your
        data will be moved and checked.
      </p>

      <h3>What do you gain by replacing spreadsheets with software?</h3>
      <p>
        Potential gains include entering information once, clearer responsibility, controlled access
        and a history of changes. How much that is worth depends on how often the work happens and what
        goes wrong today, so estimate it from your own process rather than a general figure.
      </p>

      <h3>What platforms should I consider for replacing spreadsheet workflows?</h3>
      <p>
        There are four broad options: features in software you already use, an established product for
        that type of work, a low-code database or app builder, and custom software. Check how each one
        handles access, exporting your data, connections to your other tools and ongoing cost.
      </p>

      <h2>Next steps</h2>
      <p>
        If you think an internal tool is warranted, the{' '}
        <Link href="/services/custom-software">custom software and internal tools</Link> page explains
        what I build and how projects are scoped. If the spreadsheet can stay and the repetitive work
        around it is the problem, see{' '}
        <Link href="/services/workflow-automation">workflow automation</Link>. You can also{' '}
        <Link href={contactHref('spreadsheet-guide')}>get in touch</Link> directly.
      </p>
      </>
    </ArticleShell>
  )
}
