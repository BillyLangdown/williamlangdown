import Link from 'next/link'
import ArticleShell from '@/components/article/ArticleShell'
import { ArticlePanel, ArticleTable } from '@/components/article/blocks'
import { getGuide } from '@/lib/guides'
import { guideMetadata } from '@/lib/article/guideMetadata'
import { IMPLEMENTATION_FROM, currentPrice, formatPrice, introOffers } from '@/lib/servicePricing'
import { contactHref } from '@/lib/site'

const guide = getGuide('cost-of-replacing-spreadsheets-with-custom-software')!
export const metadata = guideMetadata(guide)
export const revalidate = 3600

const consultation = formatPrice(currentPrice(introOffers.consultation))
const review = formatPrice(currentPrice(introOffers.systemsReview))
const implementation = formatPrice(IMPLEMENTATION_FROM)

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
        There is no reliable single figure, because &ldquo;replacing a spreadsheet&rdquo; can mean a small tidy-up or a
        system your whole business runs on. My own implementation work, including custom software, starts from{' '}
        {implementation}. Prices can be a lot higher depending on the scope, because I want to put in the hours to make
        sure what I build works well and is as safe to use as possible. That is my starting price in pounds sterling
        (GBP). It is not a market average, and other suppliers and countries will differ.
      </p>
      <p>
        The useful question is what an option costs to start and to keep running, compared with what it is likely to
        change.
      </p>

      <h2>What affects the cost</h2>

      <h3>How complex the process is</h3>
      <p>
        Count the stages, rules, approvals and exceptions. A list with an owner and status is simpler than a process where
        the next step depends on the customer, the value and who is available.
      </p>

      <h3>How many people use it</h3>
      <p>
        More users can mean more roles, training and support. It also affects subscription costs where a product charges
        per person.
      </p>

      <h3>Moving existing data</h3>
      <p>
        Tidy, consistent data moves more easily than years of mixed formats, duplicates and notes typed into cells.
        Someone who knows the data usually has to decide what is correct.
      </p>

      <h3>Connections to other software</h3>
      <p>
        Each connection depends on what the other product allows, which plan you are on and what should happen when it
        fails. Some products only offer access on certain plans.
      </p>

      <h3>Permissions and security</h3>
      <p>
        Different access for different people, records of changes, sensitive information and sign-in requirements all add
        design and testing.
      </p>

      <h3>Reporting</h3>
      <p>
        A list of what is overdue is straightforward. Combining history from several sources into trusted figures takes
        more work.
      </p>

      <h3>Development, testing and training</h3>
      <p>
        Testing with real examples, including awkward ones, takes time from both the builder and your team. So does
        teaching people a new way of working. Include your own hours: they are a real cost even without an invoice.
      </p>

      <h3>Hosting, licences and maintenance</h3>
      <p>
        Software keeps costing money after it starts: subscriptions or hosting, backups, security updates, fixes when
        connected services change and later improvements.
      </p>

      <h2>How the cost structures compare</h2>
      <ArticleTable
        caption="Cost structures of four approaches"
        head={['Approach', 'Mainly paid at the start', 'Mainly paid to keep it', 'Easy to overlook']}
        rows={[
          ['Improve the spreadsheet', 'Time to restructure and agree the process', 'Time to keep it in order', 'It may depend on one person'],
          ['Buy established software', 'Setup, data import and training', 'Subscription, often per user', 'Plan limits, add-ons and the cost of leaving'],
          ['Low-code or no-code tools', 'Time to design, build and test', 'Platform fees per user or by usage, plus upkeep', 'Someone still has to understand and maintain it'],
          ['Custom software', 'Scoping, building, testing and migration', 'Hosting, security updates, support and changes', 'Dependence on whoever can maintain it'],
        ]}
      />

      <h3>Some published list prices</h3>
      <p>
        Platform prices help show the different ways charges build up. These were read from each supplier&rsquo;s pricing
        page on 30 November 2026. Tax may be extra, billing terms vary, and prices may differ by country and will change.
        Check the linked page for your own quote.
      </p>
      <ArticleTable
        caption="Published list prices read on 30 November 2026"
        head={['Product and plan', 'Published price', 'How it is charged']}
        rows={[
          [
            <Source key="a" href="https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing">Power Apps Premium</Source>,
            '$20 (US pricing page)',
            'Per user per month, paid yearly',
          ],
          [
            <Source key="b" href="https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing">Power Automate Premium</Source>,
            '$15 (US pricing page)',
            'Per user per month, paid yearly',
          ],
          [<Source key="c" href="https://n8n.io/pricing">n8n Starter (hosted)</Source>, '€20', 'Per month when billed yearly, with a limit on workflow runs'],
          [<Source key="d" href="https://workspace.google.com/pricing">Google Workspace Business Starter</Source>, '£5.90 (UK pricing shown)', 'Per user per month, with a one year commitment'],
        ]}
      />
      <p>
        These are not alternatives to one another like for like, and none includes the time to design, build or look after
        what you make with it. You may already pay for some of these capabilities.
      </p>

      <h2>Starting costs and ownership costs</h2>
      <p>
        The starting cost is what it takes to get the new way of working running. The ownership cost is everything after
        that, for as long as you use it. An option with a low price to start can cost more over several years, and the
        reverse is also true. Compare each option over the same period, usually three years, and ask what it would cost to
        leave.
      </p>

      <h2>An illustrative example: is it worth it?</h2>
      <ArticlePanel title="Every figure in this example is an assumption">
        <p>
          The business is made up. The software, build and running costs are not market prices or quotes. The build figure
          of £4,000 is an assumed example for a project with a wider scope than my starting price. All amounts are in
          GBP.
        </p>
      </ArticlePanel>
      <p>
        A team spends 6 hours a week updating, checking and chasing information held in a spreadsheet. Over 48 working
        weeks that is 288 hours. At an assumed £22 an hour, the time is worth £6,336 a year. No option removes all of it.
      </p>
      <ArticleTable
        caption="Assumptions for three options over three years"
        head={['Assumption', 'Improve the spreadsheet', 'Buy software', 'Custom build']}
        rows={[
          ['Share of the 288 hours recovered', '20%', '50%', '60%'],
          ['Paid to suppliers to start', 'Nothing', 'Nothing', '£4,000'],
          ['Your team’s time to start, at £22', '15 hours (£330)', '30 hours (£660)', '25 hours (£550)'],
          ['Running cost each year', '4 hours of upkeep (£88)', 'Subscription of £60 a month (£720)', 'Hosting and support of £600'],
        ]}
      />
      <ArticleTable
        caption="Three year results of the illustrative comparison"
        head={['Over three years', 'Improve the spreadsheet', 'Buy software', 'Custom build']}
        rows={[
          ['Total cost', '£594', '£2,820', '£6,350'],
          ['Value of time recovered', 'About £3,802', 'About £9,504', 'About £11,405'],
          ['Value of time minus cost', 'About £3,208', 'About £6,684', 'About £5,055'],
          ['Of the cost, money paid out', '£0', '£2,160', '£5,800'],
        ]}
      />
      <p>
        On these assumptions, the custom build recovers the most time but does not give the best result, because it costs
        more. The table also assumes the full benefit from the first week, which is optimistic.
      </p>
      <p>
        Now halve the share of time each option recovers. The value of time minus cost becomes about £1,307 for the
        improved spreadsheet and £1,932 for bought software, while the custom build costs about £648 more than the time is
        worth. A decision that depends on the optimistic case deserves more testing before you commit.
      </p>
      <p>
        The build price makes a large difference. If the same custom build came in at £1,500, its value of time minus cost
        would be about £7,555 in the first case and £1,852 in the second. That is why it matters to agree the scope before
        comparing options.
      </p>

      <h3>Recovered time is not the same as saved cash</h3>
      <p>
        Time recovered is capacity. It is valuable if it goes into work that matters, such as faster replies or more
        careful checks. It only becomes cash if a cost actually falls, for example paid overtime or temporary cover, or if
        the capacity brings in income you would not otherwise have had. In this example, the supplier payments are real
        money. The recovered hours may not be.
      </p>

      <h3>How to run this for your own process</h3>
      <ol>
        <li>Record the time spent over a few typical weeks.</li>
        <li>Use your own hourly cost.</li>
        <li>Get real quotes, including running costs and add-ons.</li>
        <li>Use a cautious estimate of time recovered, then test half of it.</li>
        <li>Count your team&rsquo;s time to set up and learn.</li>
        <li>List what the figures leave out, such as fewer errors, better visibility, risk and disruption.</li>
      </ol>

      <h2>What my services cost</h2>
      <p>You do not need all of these, and none requires another.</p>
      <ArticleTable
        caption="My current prices in pounds sterling"
        head={['Service', 'What it covers', 'Price']}
        rows={[
          [
            <Link key="c" href="/services/technology-consultation">Technology consultation</Link>,
            'A one-hour meeting, then an hour to research and write your plan',
            consultation,
          ],
          [
            <Link key="r" href="/services/business-systems-review">Business systems review</Link>,
            'One agreed system or workflow, with a prioritised improvement report',
            review,
          ],
          [
            <Link key="i" href="/services/technology-implementation">Technology implementation</Link>,
            'Individually scoped work to put an agreed solution in place',
            `From ${implementation}`,
          ],
        ]}
      />
      <p>
        If you proceed with implementation following a systems review, I&rsquo;ll credit the review fee towards a project
        commissioned within 60 days. Implementation is paid 50% before work starts and 50% on delivery. Software
        subscriptions and licences are separate and paid to their suppliers. If you are outside the UK, ask about currency
        and any tax that may apply before agreeing work.
      </p>

      <h2>Before you spend anything</h2>
      <p>
        Check whether a clearer process or a feature you already pay for would do the job. My guide to{' '}
        <Link href="/blog/automate-or-replace-business-spreadsheets">automating or replacing a spreadsheet</Link> can help
        narrow the choice, and{' '}
        <Link href="/blog/when-should-a-business-replace-spreadsheets-with-custom-software">
          when to replace a spreadsheet
        </Link>{' '}
        covers the warning signs. For costs of automating other work, see{' '}
        <Link href="/blog/how-much-does-business-workflow-automation-cost-uk">business workflow automation costs</Link>.
        If you would like to talk through your own figures, <Link href={contactHref('spreadsheet-cost')}>send me a message</Link>.
      </p>
      </>
    </ArticleShell>
  )
}
