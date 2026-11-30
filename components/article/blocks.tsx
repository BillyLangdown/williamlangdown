import Image from 'next/image'
import Link from 'next/link'
import Arrow from '@/components/system/Arrow'
import BookingCta from '@/components/booking/BookingCta'
import { MESSAGE_HREF } from '@/lib/booking'
import { cardButtonClass, cardButtonFilledClass, textLinkClass } from '@/components/system/styles'
import type { Recommendation } from '@/lib/article/settings'

/* The few components an article may use beyond ordinary text. Most paragraphs
   should stay ordinary text. */

/** A comparison table. Below sm each row stacks into labelled lines, so no
    column is hidden off screen. Roles keep the table semantics when stacked. */
export function ArticleTable({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <figure className="mt-8 overflow-hidden rounded-surface border border-ink/15 bg-paper">
      <table role="table" className="w-full border-collapse text-left text-body max-sm:block">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row">
            {head.map((cell) => (
              <th role="columnheader" key={cell} scope="col" className="border-b border-ink/15 bg-bone-deep px-4 py-3 text-label font-semibold text-ink">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {rows.map((row, r) => (
            <tr role="row" key={r} className="border-t border-ink/10 first:border-t-0 max-sm:block max-sm:py-3">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th role="rowheader" key={i} scope="row" className="px-4 py-3 align-top font-semibold text-ink max-sm:block max-sm:py-1">
                    {cell}
                  </th>
                ) : (
                  <td role="cell" key={i} className="px-4 py-3 align-top text-secondary max-sm:block max-sm:py-1">
                    <span aria-hidden="true" className="block text-support font-semibold text-ink sm:hidden">
                      {head[i]}
                    </span>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

/** Supporting information, or a practical example, on a neutral surface. */
export function ArticlePanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <aside className="mt-8 rounded-surface bg-bone-deep p-6">
      <p className="!mt-0 text-label font-semibold text-ink">{title}</p>
      <div className="[&>p]:mt-3">{children}</div>
    </aside>
  )
}

export function ArticleFigure({ src, alt, width, height, caption }: { src: string; alt: string; width: number; height: number; caption?: string }) {
  return (
    <figure className="mt-8">
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 720px, calc(100vw - 32px)" className="mx-auto h-auto max-h-[640px] w-auto max-w-full" />
      {caption && <figcaption className="mt-3 text-support text-secondary">{caption}</figcaption>}
    </figure>
  )
}

/** The one commercial suggestion an article carries. */
export function ServiceRecommendation({ heading, body, href, label }: Recommendation) {
  return (
    <aside aria-labelledby="recommendation-heading" data-nav-theme="dark" className="mt-12 rounded-surface bg-navy p-6 lg:p-8">
      <h2 id="recommendation-heading" className="text-card-title font-semibold text-bone">
        {heading}
      </h2>
      <p className="mt-2 text-body text-bone/85">{body}</p>
      <BookingCta location="article_end" className={`group mt-6 ${cardButtonClass} ${cardButtonFilledClass} sm:inline-flex sm:w-auto`}>
        <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
      </BookingCta>
      <p className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
        <Link href={href} className={`inline-flex min-h-11 items-center text-support text-bone ${textLinkClass}`}>
          {label}
        </Link>
        <Link href={MESSAGE_HREF} className={`inline-flex min-h-11 items-center text-support text-bone ${textLinkClass}`}>
          Send a message
        </Link>
      </p>
    </aside>
  )
}
