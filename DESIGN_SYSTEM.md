# Design system

**Status: PROVISIONAL.** Nothing here is final until William has visually approved the
homepage experiment (started 2026-11-27). The homepage is the reference implementation.
Services, About, Articles, Contact and the three commercial service pages now follow it.
Other pages share the primary navigation but have not otherwise been migrated.

Sources of truth in code: `tailwind.config.ts` (tokens), `app/globals.css` (responsive
layout variables), `components/system/` (primitives). If this file and the code disagree,
fix one of them in the same change.

## Two layers: brand presentation and functional interface

The direction is a distinctive brand identity combined with clean, contemporary SaaS
interface design.

| | Brand presentation | Functional interface |
|---|---|---|
| Where | Hero, section headings, photography, textures, project work | Information panels, calculator, service cards, forms, tools |
| Type | Fraunces, expressive | Plus Jakarta Sans only, including titles, prices and figures |
| Shape | Square photography and project media, arched portrait | `rounded-surface` panels, `rounded-control` buttons and inputs |
| Priority | Character | Clarity, organisation, usability |
| Actions | Text links | Real buttons |

Clay is a reference for page framing, outer margins and imagery treatment only. It is not
a reference for functional components. Inside them: no serif type, editorial asymmetry,
open space for effect, large decorative containers, or text links in place of buttons.

## Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `bone` / `surface` | `#F6F3EE` | Page background, text on navy | |
| `bone-deep` / `subtle` | `#ECE6D9` | Alternate light section | |
| `paper` | `#FCFBF8` | Functional panels and cards | |
| `navy` / `ink` | `#10233F` | Headings, body text, navy fields, primary button | 14.2:1 on bone |
| `navy-deep` | `#0A1830` | Primary button hover | |
| `charcoal` | `#2B2B2B` | Defined, not used on the homepage | |
| `secondary` | `#4A463F` | Supporting text on light | 8.5:1 on bone, 7.5:1 on bone-deep |
| `tertiary` | `#8C887D` | Not for text. Fails AA | 3.2:1 on bone |
| `stone` | `#A8A8A0` | Defined, not used on the homepage | |
| `terracotta` / `accent` | `#C1613D` | Accent: underlines, icons, rules, slider fill | 3.8:1: not for small text |
| `terracotta-deep` | `#994525` | Small terracotta text on light | 5.9:1 on bone |
| `terracotta-light` | `#DB7C58` | Terracotta on navy | 5.3:1 on navy |
| `border-light` | `#DEDACC` | Section and list dividers | |

`paper`, `terracotta-deep` and `terracotta-light` are not new colours. They were raw hex
values already on the page and now have names. Text on navy uses `bone` at 100%, 85%, 75%
or 70% opacity. Small text never goes below 60%.

Gradients are limited to legibility scrims over photography and textures: `heroScrim`
(homepage and Services heroes), the portrait scrim, and the localised pool behind the text
on commercial heroes (`components/commercial/heroImages.ts`).

## Typography

Fraunces (`font-display`, regular weight, optical sizing) for the hero and section
headings. Plus Jakarta Sans (`font-sans`) for everything functional.

| Token | Size (mobile to desktop) | Line height | Tracking | Use |
|---|---|---|---|---|
| `text-hero` | clamp(1.95rem, 2.9vw, 3.4rem) | 1.1 | -0.025em | Services hero statement |
| `text-home-hero` | clamp(2.375rem, 3.55vw, 4.25rem) | 1.08 | -0.025em | Homepage hero statement, 768 to 1023 (added 2026-11-29) |
| `text-home-hero-wide` | clamp(2.75rem, 4.5vw, 5.75rem) | 1.04 | -0.03em | Homepage hero statement from 1024 (added 2026-11-30, pending approval) |
| `text-page` | 36 to 56px | 1.1 | -0.025em | Page headings (H1), and at most two lead statements on the homepage |
| `text-section` | 30 to 44px | 1.12 | -0.02em | Section headings (H2) |
| `text-title` | 22 to 24px | 1.22 | -0.01em | Fraunces subheadings in brand sections: articles |
| `text-label` | 16px, semibold | 1.375 | 0 | Jakarta subheadings: cards, panel and list headings |
| `text-figure` | 40px, semibold, tabular | 1.15 | -0.02em | Calculator result |
| `text-price` | 36px, semibold, tabular | 1.15 | -0.02em | Offer prices |
| `text-card-title` | 20px, semibold | 1.3 | 0 | Service card titles |
| `text-panel-title` | 18px, semibold | 1.375 | 0 | Tool headings |
| `text-meta` | 13px | 1.4 | 0 | Price labels and price details |
| `text-quote` | 20 to 24px | 1.5 | 0 | Testimonial (Jakarta) |
| `text-lead` | 17 to 18px | 1.6 | 0 | Introductory paragraph under a heading |
| `text-body` | 16px | 1.625 | 0 | Body |
| `text-list` | 15px | 1.5 | 0 | Card descriptions |
| `text-support` | 14px | 1.6 | 0 | Descriptions, links, buttons |

Dense functional text (panel descriptions, card inclusions, closing notes) is
`text-sm leading-normal`: 14px at 1.5.
| `text-caption` | 12px | 1.5 | 0 | Captions and small print |

**Readable service copy** (`readableBodyClass`, added for the commercial pages): `text-body`
in `secondary`, 16px at 1.625. With it, information headings use `text-panel-title` (18px)
and secondary notes stay at `text-support` (14px).

Links and buttons: `text-support`, weight 600. Headings use `text-balance`.

Text widths: section intro `max-w-2xl`; body copy `max-w-xl` or narrower; lead statement
about 19ch; long-form passages use the reading container.

Documented exceptions: the mobile hero statement (sized to fit its three lines), the
oversized hero name and background words, the testimonial quote mark, desktop nav labels, project tags, the footer, and the `leading-snug`
treatment inside the calculator.

## Spacing

Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px (Tailwind `1 2 3 4 6 8 12 16 24 32`).
128 is reserved; the homepage does not use it. New spacing uses only these steps.

| Relationship | Value |
|---|---|
| Section padding (`py-section`) | 64px mobile, 96px from 768 |
| Compact section (`py-section-compact`) | 48px mobile, 64px from 768 |
| Heading to description | 12px (`mt-3`) |
| Eyebrow-free label to heading (legacy sections only) | 16px |
| Paragraph to paragraph | 16px |
| Heading block to content | 32px, or 48px before a card row or list on desktop |
| Heading block to wide media | 48px mobile, 64px from 768 |
| Text to action | 8px for a text link in a caption, 24px otherwise |
| Functional panel and card padding | 24px at every width (intro cards: 16px, 24px desktop) |
| Functional heading block to content | 32px |
| Gap between functional panels or cards | 24px (`gap-6`) |
| Button padding | 48px minimum height; 24px sides (offer cards 16px) |
| Section transitions | Hard edge between flat fields. No gradient joins |

Existing exceptions: hero positioning offsets, nav link gaps and calculator internals
(2px and 10px steps).

Compact sections: the toolkit, commercial services and the footer.

## Gutters, containers and grid

### Hero-aligned frame (homepage and inner pages)
Two pieces used together:

- `heroGutterClass` on the section: the same side inset as the hero photograph.
- `homeSectionWidthClass` (`components/home/sectionWidth.ts`) on the element inside: from
  1024, `calc(100% - 3rem)` up to 1254px, centred. Headings, panels and cards then line up
  with the content inside the hero, not with the edge of its background image.

| Viewport | Side padding (`heroGutterClass`) |
|---|---|
| below 768 | 16px |
| 768 to 1023 | 24px |
| 1024 to 1535 | 32px |
| 1536 and up | 48px |

`innerSectionClass` combines the gutter with the standard inner section padding (38px
mobile, 52px from 768) on bone. If the hero inset in `Hero.tsx` changes, change this too.

### Container system

| Viewport | Gutter (`px-gutter`) | Grid gap (`gap-grid`) |
|---|---|---|
| below 768 | 20px | 16px |
| 768 to 1023 | 32px | 24px |
| 1024 to 1439 | 48px | 32px |
| 1440 and up | 64px | 32px |

| Container | Content max width | Use |
|---|---|---|
| `<Container width="wide">` | 1440px | Large photographs, project imagery, video |
| `<Container>` (standard) | 1120px | Most sections |
| `<Container width="reading">` | 768px | Long passages. Not yet used on the homepage |

Each max width is content width; the gutter sits outside it. At 1440 a wide edge is 64px
and a standard edge 160px. At 1280 they are 48px and 80px. At 1024 and below they match.

Grid: `gridClass` gives 1 column on mobile and 12 from 768. Splits in use: 4 + 7 (one
empty column), 5 + 5 (one or two empty), centred 8 and
10. Three equal items use `grid-cols-3`.

Breakpoints are Tailwind defaults (`sm` 640, `md` 768, `lg` 1024) plus the 1440 gutter
step. Local ones: 480 (intro cards), 560 (function list).

Functional splits: the toolkit is 60/40 (`3fr 2fr`), the service cards three equal columns,
both from 1024.

The hero is inset within the page frame. Section background colour may bleed; photography, project imagery and video sit inside a container.

The project showcase sections keep their original layout and styling and are outside
this system for now.

## Borders and radii

| Token | Value | Use |
|---|---|---|
| `rounded-control` | 6px | Buttons, inputs, icon tiles |
| `rounded-surface` | 8px | Functional panels, cards and tools |
| none | 0 | Photographs, project imagery, video |

Existing exceptions: the arched portrait on the homepage and About (8px base), 2px project
tags, slider thumbs.

Borders: 1px. `border-ink/10` inside panels and around imagery whose own background is
close to the page colour; `border-ink/15` or `/20` for list and section rules;
`border-light` between light sections. Functional panels are `paper`, `rounded-surface`, with a 1px `border-navy/[0.09]` border. The
systems review service card is navy, with no badge or elevation.

Shadows: none on functional components.

## Image treatments

- Square corners, no cards, no frames. A hairline only where the image would otherwise
  dissolve into the page.
- Do not crop interface screenshots in a way that cuts text. Where a ratio differs from
  its neighbours, hold a shared box and align the bottom edge (see "More work").
- Photography of William is black and white. The About portrait keeps its
  `grayscale(1) contrast(1.05) brightness(0.95)` filter, base scrim and terracotta edge.
- Always set `next/image` `sizes` to the rendered column width.
- Supply wide-container images at twice their displayed width.

## Motion

| Motion | Spec |
|---|---|
| `ScrollReveal` | 22px rise and fade, 650ms ease-out, once |
| Testimonial, CTA (Framer) | 16 to 20px rise, 500 to 550ms, cubic-bezier(0.16, 1, 0.3, 1) |
| Hero name and statement | Scroll-linked drift and fade; off for reduced motion |
| Background words | 50px parallax; off for reduced motion |
| Link arrow | 4px nudge, 200ms |
| Card button arrow | 4px nudge, 200ms |
| Video | Muted loop, loads near the viewport |

No new animation without approval. Known gaps (unchanged by this work): `ScrollReveal`,
the testimonial and CTA reveals, and the "More work" videos do not respond to reduced
motion. The PEA video does.

## Interaction states

| Element | Hover | Focus visible |
|---|---|---|
| Text link (`textLinkClass`) | Text turns terracotta | 2px current-colour outline, 4px offset |
| Primary button | `navy-deep` | 2px navy outline, 4px offset |
| Card button, outlined | 7% navy tint, arrow nudge (whole card is clickable) | 2px navy outline, 2px offset |
| Card button, filled | `navy-deep`, arrow nudge (whole card is clickable) | 2px navy outline, 2px offset |
| Article item | Title terracotta, arrow nudge | 2px navy outline on the whole item |
| Nav | Hero: terracotta. Secondary bar: 70% opacity | 2px outline, 8px offset |

Informational cards and lists have no hover state. Touch targets for primary actions are
at least 44px.
