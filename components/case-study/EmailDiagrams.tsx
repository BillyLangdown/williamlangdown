import { ArrowRight, CircleAlert, CircleCheck } from 'lucide-react'
import { readableBodyClass } from '@/components/system/styles'

/* Diagrams for the Informed Decisions case study. NEW, pending approval: they use
   only existing tokens (navy, bone, paper, terracotta, rounded-surface and
   rounded-control, existing type sizes). No client domain, DNS values or full
   addresses appear in them. */

type Status = 'problem' | 'fixed'

function StatusIcon({ status }: { status: Status }) {
  const Icon = status === 'problem' ? CircleAlert : CircleCheck
  const colour = status === 'problem' ? 'text-terracotta-deep' : 'text-navy'
  return (
    <>
      <Icon aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${colour}`} strokeWidth={2} />
      <span className="sr-only">{status === 'problem' ? 'Problem: ' : 'Working: '}</span>
    </>
  )
}

/* ---------- Service map: the hero and the listing card ----------

   A visual aid, not documentation: the page text carries the detail. Solid
   arrows are email being delivered; dotted lines are Outlook connections. DNS
   is a label, never a box that email passes through. */

type Tone = 'before' | 'after'

const W = 480
const VIEW_H = 552
const SEND = { y: 84, h: 52 }
const HOST = { y: 232, h: 190 }
const OUT = { x: 150, y: 484, w: 180, h: 52 }
const COLS = { left: 10, right: 250, w: 220 }
const CHIP = { h: 36, gap: 8, first: 56 }

function MapBox({ x, y, w, h, tone, faded = false }: { x: number; y: number; w: number; h: number; tone: Tone; faded?: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={6}
      className={tone === 'before' ? 'fill-bone stroke-navy/25' : 'fill-navy-deep stroke-bone/35'}
      strokeWidth={1.5}
      strokeDasharray={faded ? '6 5' : undefined}
    />
  )
}

function Label({
  x,
  y,
  children,
  tone,
  size = 21,
  anchor = 'middle',
  weight = 'font-semibold',
  className,
}: {
  x: number
  y: number
  children: React.ReactNode
  tone: Tone
  size?: number
  anchor?: 'middle' | 'start'
  weight?: string
  className?: string
}) {
  return (
    <text
      x={x}
      y={y}
      dy="0.35em"
      textAnchor={anchor}
      fontSize={size}
      className={`font-sans ${weight} ${className ?? (tone === 'before' ? 'fill-ink' : 'fill-bone')}`}
    >
      {children}
    </text>
  )
}

function Mailboxes({ x, items, tone }: { x: number; items: { text: string; duplicate?: boolean }[]; tone: Tone }) {
  return (
    <>
      {items.map((item, i) => {
        const y = HOST.y + CHIP.first + i * (CHIP.h + CHIP.gap)
        const style = item.duplicate ? 'fill-terracotta/15 stroke-terracotta' : tone === 'before' ? 'fill-paper stroke-navy/20' : 'fill-navy stroke-bone/25'
        return (
          <g key={`${item.text}-${i}`}>
            <rect x={x + 12} y={y} width={COLS.w - 24} height={CHIP.h} rx={6} className={style} strokeWidth={item.duplicate ? 2 : 1} />
            <Label x={x + 26} y={y + CHIP.h / 2} anchor="start" size={19} tone={tone}>
              {item.text}
            </Label>
          </g>
        )
      })}
    </>
  )
}

function DnsTag({ tone }: { tone: Tone }) {
  const before = tone === 'before'
  return (
    <g>
      <rect
        x={20}
        y={18}
        width={440}
        height={34}
        rx={6}
        fill="none"
        className={before ? 'stroke-terracotta' : 'stroke-bone/50'}
        strokeWidth={1.5}
        strokeDasharray="5 4"
      />
      <Label x={W / 2} y={35} size={16} tone={tone} className={before ? 'fill-terracotta-deep' : 'fill-bone/85'}>
        {before ? 'DNS: incorrect routing and authentication' : 'DNS: corrected routing and authentication'}
      </Label>
    </g>
  )
}

const sendBottom = SEND.y + SEND.h
const hostTop = HOST.y - 4
const hostBottom = HOST.y + HOST.h

function BeforeMap() {
  return (
    <svg viewBox={`0 0 ${W} ${VIEW_H}`} role="img" aria-labelledby="map-before-title" className="h-auto w-full">
      <title id="map-before-title">
        Before: incoming email and website enquiries were directed to Fasthosts. Microsoft 365 held two work mailboxes and a shared support mailbox, Fasthosts
        held a separate support mailbox with the same address, and Outlook was connected to both.
      </title>
      <defs>
        <marker id="arrow-before" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="fill-terracotta" />
        </marker>
      </defs>
      <DnsTag tone="before" />
      <g fill="none" strokeWidth={3} strokeLinecap="round" className="stroke-terracotta">
        <path d={`M120 ${sendBottom} C120 184, 100 184, 100 ${hostTop}`} markerEnd="url(#arrow-before)" />
        <path d={`M360 ${sendBottom} C360 196, 190 172, 190 ${hostTop}`} markerEnd="url(#arrow-before)" />
      </g>
      <g fill="none" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="1 7" className="stroke-terracotta">
        <path d={`M${OUT.x + 30} ${OUT.y} C${OUT.x + 30} 454, 120 456, 120 ${hostBottom + 2}`} />
        <path d={`M${OUT.x + OUT.w - 30} ${OUT.y} C${OUT.x + OUT.w - 30} 454, 360 456, 360 ${hostBottom + 2}`} />
      </g>

      <MapBox x={COLS.left} y={SEND.y} w={COLS.w} h={SEND.h} tone="before" />
      <Label x={120} y={SEND.y + SEND.h / 2} tone="before">
        Incoming email
      </Label>
      <MapBox x={COLS.right} y={SEND.y} w={COLS.w} h={SEND.h} tone="before" />
      <Label x={360} y={SEND.y + SEND.h / 2} tone="before">
        Website (Resend)
      </Label>

      <MapBox x={COLS.left} y={HOST.y} w={COLS.w} h={HOST.h} tone="before" />
      <Label x={COLS.left + 14} y={HOST.y + 28} anchor="start" tone="before">
        Fasthosts
      </Label>
      <Mailboxes x={COLS.left} tone="before" items={[{ text: 'support@', duplicate: true }]} />

      <MapBox x={COLS.right} y={HOST.y} w={COLS.w} h={HOST.h} tone="before" />
      <Label x={COLS.right + 14} y={HOST.y + 28} anchor="start" tone="before">
        Microsoft 365
      </Label>
      <Mailboxes x={COLS.right} tone="before" items={[{ text: 'Work mailbox' }, { text: 'Work mailbox' }, { text: 'Shared support@', duplicate: true }]} />

      <MapBox x={OUT.x} y={OUT.y} w={OUT.w} h={OUT.h} tone="before" />
      <Label x={W / 2} y={OUT.y + OUT.h / 2} tone="before">
        Outlook
      </Label>
    </svg>
  )
}

function AfterMap() {
  return (
    <svg viewBox={`0 0 ${W} ${VIEW_H}`} role="img" aria-labelledby="map-after-title" className="h-auto w-full">
      <title id="map-after-title">
        After: incoming email and website enquiries are delivered to Microsoft 365, which holds the two work mailboxes and the shared support mailbox. Outlook
        is set up to connect only to Microsoft 365. The old Fasthosts email hosting is retained for historical access.
      </title>
      <defs>
        <marker id="arrow-after" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="fill-bone" />
        </marker>
      </defs>
      <DnsTag tone="after" />
      <g fill="none" strokeWidth={3} strokeLinecap="round" className="stroke-bone">
        <path d={`M120 ${sendBottom} C120 196, 290 172, 290 ${hostTop}`} markerEnd="url(#arrow-after)" />
        <path d={`M360 ${sendBottom} C360 184, 380 184, 380 ${hostTop}`} markerEnd="url(#arrow-after)" />
      </g>
      <path
        d={`M${OUT.x + OUT.w - 30} ${OUT.y} C${OUT.x + OUT.w - 30} 454, 360 456, 360 ${hostBottom + 2}`}
        fill="none"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray="1 7"
        className="stroke-bone"
      />

      <MapBox x={COLS.left} y={SEND.y} w={COLS.w} h={SEND.h} tone="after" />
      <Label x={120} y={SEND.y + SEND.h / 2} tone="after">
        Incoming email
      </Label>
      <MapBox x={COLS.right} y={SEND.y} w={COLS.w} h={SEND.h} tone="after" />
      <Label x={360} y={SEND.y + SEND.h / 2} tone="after">
        Website (Resend)
      </Label>

      <g opacity={0.5}>
        <MapBox x={COLS.left} y={HOST.y} w={COLS.w} h={HOST.h} tone="after" faded />
        <Label x={COLS.left + 14} y={HOST.y + 28} anchor="start" tone="after">
          Fasthosts
        </Label>
        <Label x={COLS.left + 14} y={HOST.y + 64} anchor="start" size={18} weight="font-normal" tone="after">
          Retained for
        </Label>
        <Label x={COLS.left + 14} y={HOST.y + 88} anchor="start" size={18} weight="font-normal" tone="after">
          historical access
        </Label>
      </g>

      <MapBox x={COLS.right} y={HOST.y} w={COLS.w} h={HOST.h} tone="after" />
      <Label x={COLS.right + 14} y={HOST.y + 28} anchor="start" tone="after">
        Microsoft 365
      </Label>
      <Mailboxes x={COLS.right} tone="after" items={[{ text: 'Work mailbox' }, { text: 'Work mailbox' }, { text: 'Shared support@' }]} />

      <MapBox x={OUT.x} y={OUT.y} w={OUT.w} h={OUT.h} tone="after" />
      <Label x={W / 2} y={OUT.y + OUT.h / 2} tone="after">
        Outlook
      </Label>
    </svg>
  )
}

/** Before and after: stacked, side by side from 1024. */
export function ServiceMap() {
  return (
    <div id="service-map" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <figure className="rounded-surface border border-navy/[0.09] bg-paper p-4 md:p-6 lg:p-8">
        <figcaption className="text-label font-semibold text-ink">Before</figcaption>
        <div className="mx-auto mt-4 max-w-md lg:max-w-none">
          <BeforeMap />
        </div>
      </figure>
      <figure className="rounded-surface bg-navy p-4 md:p-6 lg:p-8">
        <figcaption className="text-label font-semibold text-bone">After</figcaption>
        <div className="mx-auto mt-4 max-w-md lg:max-w-none">
          <AfterMap />
        </div>
      </figure>
    </div>
  )
}

/* ---------- Mail routes: where email was going ---------- */

const ROUTES: {
  title: string
  steps: string[]
  outcome: string
  access?: boolean
}[] = [
  {
    title: 'Incoming email',
    steps: ['Someone emails the business', 'Fasthosts mailboxes'],
    outcome: 'The public MX records pointed to Fasthosts, while the founders worked in Microsoft 365.',
  },
  {
    title: 'Sending',
    steps: ['Founders send from Microsoft 365', 'Recipient’s mail server'],
    outcome: 'SPF did not authorise Microsoft 365, so emails were rejected or marked as spam.',
  },
  {
    title: 'Website enquiries',
    steps: ['Website form', 'Resend', 'Fasthosts support@'],
    outcome: 'Enquiries followed the same routing to Fasthosts. Resend’s DKIM record was also missing.',
  },
  {
    title: 'Reading email',
    steps: ['Fasthosts mailboxes', 'Microsoft 365 mailboxes'],
    outcome: 'Outlook was connected to both, showing two independent support@ mailboxes under one address.',
    access: true,
  },
]

export function MailRoutes() {
  return (
    <figure>
      <ol className="border-t border-ink/15">
        {ROUTES.map((route) => (
          <li
            key={route.title}
            className="grid grid-cols-1 gap-3 border-b border-ink/15 py-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)_minmax(0,1.6fr)] lg:items-center lg:gap-8"
          >
            <h3 className="text-label font-semibold text-ink">{route.title}</h3>
            <ol className="flex flex-wrap items-center gap-2">
              {route.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  {i > 0 &&
                    (route.access ? (
                      <span className="text-support text-secondary">and</span>
                    ) : (
                      <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-secondary" />
                    ))}
                  <span className="rounded-control border border-navy/[0.09] bg-paper px-3 py-2 text-support font-semibold text-ink">{step}</span>
                </li>
              ))}
            </ol>
            <p className={`flex gap-2 ${readableBodyClass}`}>
              <StatusIcon status="problem" />
              <span>{route.outcome}</span>
            </p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-support text-secondary">
        How email was moving when the investigation began. Arrows show email being delivered; DNS records are looked up along the way, not passed through.
      </figcaption>
    </figure>
  )
}

/* ---------- Responsibilities: who did each job, before and after ---------- */

const JOBS: { job: string; before: string; after: string }[] = [
  {
    job: 'Receiving',
    before: 'Fasthosts, through the public MX records, while the founders worked in Microsoft 365.',
    after: 'Microsoft 365, verified by testing on all three active addresses.',
  },
  {
    job: 'Sending',
    before: 'Microsoft 365 for the founders and Resend for the website, neither fully authenticated.',
    after: 'Microsoft 365 for business email and Resend for the website.',
  },
  {
    job: 'Authenticating',
    before: 'SPF without Microsoft 365, no Microsoft DKIM and the Resend DKIM record missing.',
    after: 'SPF corrected, Microsoft DKIM set up and Resend DKIM restored.',
  },
  {
    job: 'Displaying',
    before: 'Outlook connected to both providers, showing two support@ mailboxes, with no Autodiscover records.',
    after: 'Autodiscover added, and Outlook intended to connect only to Microsoft 365.',
  },
]

export function ResponsibilityTable() {
  const cell = 'block py-2 md:table-cell md:py-4 md:pr-6 md:align-top'
  return (
    <div className="rounded-surface border border-navy/[0.09] bg-paper p-6 lg:p-8">
      <table className="block w-full text-left md:table">
        <caption className="block text-left text-panel-title font-semibold text-ink md:table-caption">Who was responsible for each part of email</caption>
        <thead className="sr-only md:not-sr-only md:table-header-group">
          <tr>
            <th scope="col" className="pb-3 pt-6 text-label font-semibold text-ink md:w-1/5">
              Job
            </th>
            <th scope="col" className="pb-3 pt-6 text-label font-semibold text-ink">
              Before
            </th>
            <th scope="col" className="pb-3 pt-6 text-label font-semibold text-ink">
              After
            </th>
          </tr>
        </thead>
        <tbody className="mt-6 block border-t border-ink/15 md:mt-0 md:table-row-group">
          {JOBS.map((row) => (
            <tr key={row.job} className="block border-b border-ink/15 py-3 md:table-row md:py-0">
              <th scope="row" className="block pb-1 text-label font-semibold text-ink md:table-cell md:py-4 md:pr-6 md:align-top">
                {row.job}
              </th>
              <td className={cell}>
                <div className="flex gap-2">
                  <StatusIcon status="problem" />
                  <span className={readableBodyClass}>
                    <span className="font-semibold text-ink md:hidden">Before: </span>
                    {row.before}
                  </span>
                </div>
              </td>
              <td className={cell}>
                <div className="flex gap-2">
                  <StatusIcon status="fixed" />
                  <span className={readableBodyClass}>
                    <span className="font-semibold text-ink md:hidden">After: </span>
                    {row.after}
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
