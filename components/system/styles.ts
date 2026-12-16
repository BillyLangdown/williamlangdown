// Shared class recipes. See DESIGN_SYSTEM.md before adding to or changing these.

/** 1 column on mobile, 12 from md. Place children with md:col-* or lg:col-*. */
export const gridClass = 'grid grid-cols-1 gap-x-grid md:grid-cols-12'

export const focusClass =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current'

export const textLinkClass =
  `font-semibold underline decoration-current/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-current ${focusClass}`

/** The one accent on a page: the free call button. Everything else stays navy.
    New style for the Charles Liu experiment; needs William's approval (CLAUDE.md rule 4). */
export const accentButtonClass =
  'inline-flex min-h-14 items-center justify-center gap-3 rounded-control bg-terracotta-deep px-8 py-4 text-body font-semibold text-bone transition-colors hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta-deep'

export const primaryButtonClass =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-navy px-6 py-3 text-support font-semibold text-bone transition-colors hover:bg-navy-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy'

/* Functional interface sections framed like the hero (DESIGN_SYSTEM.md). */

/** Side padding equal to the hero's inset at every breakpoint (Hero.tsx). */
export const heroGutterClass = 'px-4 md:px-6 lg:px-8 2xl:px-12'

/** Full width card button. Add one of the two variants. */
export const cardButtonClass =
  'flex min-h-11 w-full items-center justify-between gap-3 rounded-control border px-4 py-3 text-support font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
export const cardButtonOutlineClass =
  'border-navy/35 text-navy hover:border-navy hover:bg-navy/[0.07] group-hover:border-navy group-hover:bg-navy/[0.07] focus-visible:outline-navy'
/** For a navy card, so the button and its focus ring are bone. */
export const cardButtonFilledClass =
  'border-bone bg-bone text-navy hover:border-bone-deep hover:bg-bone-deep group-hover:border-bone-deep group-hover:bg-bone-deep focus-visible:outline-bone'

/** Legibility overlay for photographic heroes (homepage and Services). */
export const heroScrim =
  'linear-gradient(180deg, rgba(10,24,48,0.15) 0%, rgba(10,24,48,0.05) 40%, rgba(10,24,48,0.55) 100%)'

/** Readable body copy on the commercial service pages: 16px at 1.625. */
export const readableBodyClass = 'text-body text-secondary'

/** Inner page section: the Business Toolkit's spacing and side padding. Pair
    with homeSectionWidthClass on the element inside. */
export const innerSectionClass = `bg-bone py-[38px] md:py-[52px] ${heroGutterClass}`
