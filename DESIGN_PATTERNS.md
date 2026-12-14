# Layout patterns

**Status: PROVISIONAL**, pending visual approval of the homepage. These are candidates.
Pages are composed from these eight. A new pattern must be named as new and approved
before it is added here. Tokens are defined in `DESIGN_SYSTEM.md`.

All patterns: headings are left aligned to the section edge. Functional patterns follow the
"functional interface" rules in `DESIGN_SYSTEM.md`.

## 1. Editorial text and image split
- **Purpose:** introduce a person or idea beside a real image.
- **Implementation:** `GrowthIntro.tsx` (standard: image 4 columns, one empty, text 7)
  and `AboutSection.tsx` (wide, on navy: image 5, one empty, text 5, vertically centred,
  inset by the gutter top and bottom).
- **Responsive:** tablet 4 + 8 (intro) and 5 + 7 (about), no empty column. Mobile stacks.
  Intro order is portrait, heading, text, cards. On mobile the portrait
  is left aligned and the About link, under the text, is right aligned. About order is portrait, text.

## 2. Wide inset media
- **Note:** not approved for the project showcase (see pattern 6).
- **Purpose:** give project work or video more room than text.
- **Implementation:** `<Container width="wide">`, square corners. Surrounding text stays
  in the standard container.
- **Responsive:** always inside the gutter, never full bleed. The homepage hero is the
  single exception.

## 3. Section heading with supporting content
- **Purpose:** open a section.
- **Implementation:** `SectionHeading.tsx`: heading, optional lead 12px below, optional
  action on the right sharing the baseline. `size="page"` or `"section"`; `onImage` for
  textured backgrounds. No eyebrow labels.
- **Responsive:** the action wraps below on narrow screens.

## 4. Business toolkit (functional)
- **Purpose:** show where technology can help, beside a working tool.
- **Implementation:** `BusinessToolkit.tsx`: `BusinessFunctions.tsx` sits unboxed on bone
  beside `AutomationSavingsCalculator.tsx`, which uses the local light surface in
  `components/home/toolkitSurface.ts`. 60/40, 24px gap, calculator starting 32px lower from
  1024, both at their natural heights. Functions use `FeatureHeading.tsx` (34px tinted icon
  tile beside a 16px Jakarta heading).
- **Responsive:** stacks below 1024, where the calculator sits on a full-width `bone-deep`
  band and, on phones, the function rows have no dividers (2026-11-30).
- **Do not:** use serif headings or give each function its own card.

## 5. Commercial service cards (functional)
- **Purpose:** compare the three offers. Only for these offers.
- **Implementation:** `CommercialServices.tsx`, `ServiceCards.tsx`, `lib/servicePricing.ts`,
  `PriceBlock.tsx` and `CheckList.tsx`. Centred heading. Three equal cards on subgrid rows:
  title, description, price, inclusions, full width button. The consultancy and support card is
  navy; the others are `paper` with a faint navy border. The whole card is clickable through the
  button. The consultancy card shows
  its hourly and day rates side by side under the main price. One centred line below offers the free
  call and links to pricing. Also used on Services.
- **Responsive:** three columns from 1024, stacked below.
- **Rejected on 2026-11-27, do not reintroduce:** a navy frame around the offers, one
  continuous pricing table, editorial text link actions, repeating the hero texture.

## 6. Project showcase
- **Purpose:** show real client work.
- **Implementation:** `FeaturedProject.tsx` and `SecondaryWork.tsx` keep their original
  layouts. The wider, offset version was tried on 2026-11-27 and rejected because the
  grid fitted less well. They do not yet use the shared containers or type tokens. Do not
  change their grid without approval.

## 7. Compact informational section
- **Purpose:** secondary links or reference content.
- **Implementation:** `py-section-compact` or a rule above a wrapped row
  (`Insights.tsx` lists, `Footer system`). Articles are three
  text columns with a top rule. The testimonial sits in the centred 8 columns.
- **Responsive:** rows wrap; article columns become a ruled list; testimonial is 10
  columns at tablet.

## 8. Closing call to action
- **Purpose:** one next step at the end of a page.
- **Implementation:** homepage: `<CTABanner system />`. Inner pages: `ClosingCta.tsx`, an
  inset navy surface framed like the hero, with the bone card button.
  Heading and lead left, one button right, bottoms aligned.
- **Responsive:** button moves under the text below 768.

### Homepage hero from 1024
**Added 2026-11-30, pending approval.** `Hero.tsx`: statement bottom right with the actions
under it, right aligned, no supporting line. The primary button
is `terracotta-deep` with bone text (5.9:1), inverting to bone on hover. The image is 90% of
the height under the header, with bone below. Below 1024 the earlier hero layout is
unchanged. From 768 up the image stays in the hero and the introduction sits on bone.

## Inner page patterns

**Added 2026-11-27, pending approval.** All use the hero-aligned frame.

### Mobile menu drawer
`Nav.tsx`. The white W mark (`/images/w-logo-white.png`, linking home) over navy, then
Home, Services, About, Articles, Contact. Home is listed in the drawer only. While open it
is a dialog: scrolling is locked, Tab stays within the menu button and drawer, Escape
closes it and returns focus, and it closes on navigation or when the window widens to the
desktop layout. Reduced motion is respected.

### Shared navigation
`PrimaryNavBar.tsx` is the homepage header, rendered by `Nav.tsx` on every other public
page on bone above the hero. Below 768 a 64px bone strip carries the menu button, and the
button colour follows `data-nav-theme` sampled at 32px. No page has its own header.

### Inset photographic hero
Same side inset as the homepage hero, square corners, bone around it, never full bleed, no
extra frame. About 500px on desktop and allowed to grow. `priority` image with accurate
`sizes`. Used by `ServicesHero.tsx` and `ServiceHero.tsx`.

### Feature grid, capability rows and article preview
- `FeatureGrid.tsx`: unboxed icon, heading and text in two or three columns (About).
- `CapabilityRows.tsx`: ruled rows, each one link (Services). `readable` is the larger
  variant used on Technology implementation.
- `ArticlePreview.tsx`: cover image or an empty `bone-deep` 16:10 panel, title, excerpt.

### Enquiry form
`ContactForm.tsx`: one page, visible labels, errors tied to their fields, entries kept after
a failed send. Service options, `?service=` mapping and the analytics allow list live in
`lib/enquiry.ts`; client and server share `lib/enquiryValidation.ts`. No personal
information goes to analytics.

### Contact choice
**Added 2026-11-30, pending approval.** `components/contact/ContactOptions.tsx`: two equal
tabs (selected is navy) over one panel, either the booking calendar or the enquiry form, in
a centred 768px column with email and phone beneath. Both panels stay mounted. Call links
(`from`) open the calendar; service and topic links open the form. The form marks only
optional fields.

### FAQ
`components/system/Faq.tsx`: native disclosures. Default is open on bone (Services).
`contained` puts one `paper` surface around it with the heading in the first third from 1024.
No card per question.

## Commercial service page template

`CommercialServicePage.tsx` renders the three offer pages from `lib/commercial/`. Order:
navigation, photographic hero, the service's sections, contained FAQ, "Other ways I can
help" (two linked `paper` panels), `ClosingCta`. A page supplies content only. Prices come
from `lib/servicePricing.ts`.

### Hero (`ServiceHero.tsx`)
From 1024: 60/40, vertically centred, at least 520px. Title and introduction in bone, and a
`paper` price panel with `PriceBlock`, `CheckList`, terms, a pricing link and one solid navy
button: the enquiry, or the free call where the page sets `callFirst`. `PricingSummary.tsx`
holds the full pricing (on /services) and the short note under the cards and on capability pages. Each photograph has its own crop and a soft navy pool
behind the text (`heroImages.ts`), leaving the rest of the image unshaded. Below 1024 the
photograph is an unshaded band (208px, 256px from 640) above the text and panel.
Images: `public/images/hero-{service}.webp`, 1672 by 941.

### Section compositions (`sections.tsx`)
Use these types only. Alternate centred and left headings, and contained and open content.

| Type | Composition |
|---|---|
| `cards` | Centred heading, two by two equal `paper` cards |
| `statement` | Centred heading and short text |
| `deliverables` | `bone-deep` band, 40/60: explanation beside ruled items, optional `paper` aside |
| `stages` | Centred heading, equal columns, 48px icon tile. No cards, numbers or connectors |
| `scope` | Explanation beside a ruled list in a `paper` panel |
| `capabilities` | Left heading, `CapabilityRows readable` |
| `example` | One `bone-deep` surface: existing situation beside possible recommendations |
| `pricing` | Explanation beside a `paper` panel of price factors |

Section padding is 38px mobile and 52px from 768; `deliverables` and `stages` use 48px and
64px. An example must be labelled as hypothetical.

## Technical capability page template

**Added 2026-11-28, pending approval.** `components/capability/CapabilityPage.tsx` renders
workflow automation, software integrations, AI implementation, custom software and website
design from `lib/capability/`. A capability is not a commercial package: the page ends in
the three commercial offers. Order: navigation, photographic hero, the capability's
sections, `CommercialServices`, contained FAQ, related articles, related capabilities,
`ClosingCta`. A page supplies content only; sections are optional and may differ.

### Hero (`CapabilityHero.tsx`)
The Services hero's frame, 500px minimum, with the H1, introduction and one bone button
directly on the photograph. No price panel. From 1024 the text is left aligned to the
content grid over a localised navy pool; below that it sits at the foot over a bottom-up
shade. Crop and shade per page are in `components/capability/heroImages.ts`.
Images: `public/images/hero-capability-{page}.webp`, 1672 by 941.

### Sections (`sections.tsx`)
`cards`, `stages` and `pricing` are the commercial compositions.

| Type | Composition |
|---|---|
| `comparison` | `bone-deep` band: existing situation on `paper` beside improved on navy. Label as illustrative |
| `list` | Explanation beside unboxed `CapabilityRows` without links |
| `technology` | Full navy band, three ruled columns, optional bordered text labels. No logos |
| `principles` | Explanation beside two by two ruled, unboxed points |
| `pairs` | Centred heading over one `paper` panel of from and to pairs |
| `experience` | `bone-deep` band: real work only, with screenshot and figures where they exist |
| `work` | `bone-deep` band using the homepage's `SecondaryWork` grid. Web design only |

Do not place two `bone-deep` bands together. Name only technology the site can support, and
never imply a partnership or that software must be replaced.

### Related content
- Articles: two or three published posts chosen by slug (`lib/articles.ts`). Unpublished
  ones drop out, and the section is omitted if none remain. `ArticlePreview` shows covers
  only when every item has one.
- `RelatedPanels.tsx`: two linked `paper` panels, shared with the commercial pages.

### Enquiries
Technical pages link with `?topic=`, which records the page and preselects nothing. Web
design links with `?service=web-digital&topic=web-digital`. The commercial cards' "Not
sure" link carries the topic too.

## Case study template

**Added 2026-11-28, pending approval.** `CaseStudyLayout.tsx` renders every project:
centred introduction (client, business objective, description), the project's own lead
image or identity video inset and uncropped, a four column overview, the narrative, a navy
outcome, optional client feedback, related projects and `ClosingCta`.

Chapters, in order: The business challenge, Understanding the requirements (`bone-deep`),
Developing the solution, Implementation (only where the content supports it), The outcome.

Compositions (`blocks.tsx`): `CaseSection`, `Split`, `Figure`, `HalfFigure`, `Gallery`,
`RuledList`, `Columns`, `Panel`, `Statement`. Project media is shown whole with square
corners. No chapter or finding numbers.

Content is in `components/case-study/content/` (BVS and Garden Tablecloth, with images
from Sanity) and in the Planning Enforcement Advisory route. A study added to Sanity later
renders in the same layout from its CMS fields.

Outcomes must separate intended results, delivered functionality and measured figures.
Performance scores are not evidence of enquiries or revenue.

`ProjectPreview.tsx` and `lib/projects.ts` drive the Selected work listing and related
projects. Only genuine client projects are listed.

## Article template

**Added 2026-11-28, pending approval.** `components/article/ArticleLayout.tsx` renders every
article: `/blog/[slug]` for Sanity posts, and the two guides through `ArticleShell.tsx`.

Order: navigation, back link, H1 (`text-page`, 22 characters wide), summary, author line
with publication date, updated date only for a real content change (guides only: Sanity's
`_updatedAt` changes on any edit) and reading time at 220 words a minute; the cover inset
and never cropped (560px at most); contents and body; one service recommendation; author;
related articles. `ClosingCta` appears only when an article has no recommendation.

**Reading column** 720px. `.article-body` in `globals.css` styles both sources:
`text-article` 17 to 18px at 1.7, `text-article-heading` Fraunces H2 at 24 to 28px, H3 in
Jakarta at 20px.

**Contents** are generated from the headings. Shown for 600 words and three headings or
more. Above twelve headings only H2s are listed. Sticky beside the body from 1024 with the
current section marked; a native disclosure below that.

**Components** (`blocks.tsx`): `ArticleTable` (rows stack with labels below 640),
`ArticlePanel` for supporting information or a labelled example, `ArticleFigure`,
`ServiceRecommendation` (one per article, navy). Portable Text handles paragraphs,
headings, lists, links, quotations and images with captions. It also renders the Sanity
table plugin's shape, but the schema has no table type, so tables are only available in
guides today. No schema was changed.

Search titles, descriptions, related reading and recommendations are in
`lib/article/settings.ts`. The visible H1 and summary stay as published. Proposed CMS
edits are in `docs/article-content-proposals.md`.

Do not add `loading.tsx` to article or case study routes. It makes the server send a
placeholder first, with the content hidden until script runs.

## Supporting pages and site-wide behaviour

**Added 2026-11-28, pending approval.**

- **Document pages** (privacy policy, domain setup): no photographic hero, a centred 720px
  column using `.article-body`. Private client resources are `noindex` and left out of the
  sitemap. `noindex` is not access control.
- **404** (`app/not-found.tsx`): heading, one line, primary button and one text link.
- **Cookie consent** (`components/consent/`, `lib/consent.ts`): a bone strip at the foot,
  not a modal. Accept and reject are identical buttons. Analytics is the only optional category, and its tag loads only after consent. No advertising tags are used.
  Every advertising permission stays denied. Reopened from the footer.
- **Analytics**: use `gtagEvent`, which drops events without consent. The code sends only the
  first page view; GA4 Enhanced measurement must record history changes. Never pass form
  values to an event.
- **Sharing images**: every page passes `OG_IMAGE` (`lib/site.ts`) or its own image in
  `openGraph.images`. Next does not inherit a parent's image once a page sets `openGraph`.
- **Motion**: looping videos keep their poster when reduced motion is requested.
- **Commercial template** also renders the UX & Conversion Audit (`websiteAudit`), which is a
  secondary website service and not a fourth offer. Its price is `UX_AUDIT_PRICE`.
- Do not use the `tertiary` colour for text, or `<aside>` for the price panel.
- `npm run lint` uses `eslint.config.mjs`.

## Opt-in props during rollout
`CTABanner` and `Footer` are shared with other pages. The new layout is behind the
`system` prop. When a page is migrated, pass `system`. Once all pages use it, delete the old
branch and the prop. `FeatureHeading large`, `CapabilityRows readable` and `Faq contained`
are opt-in so earlier pages do not change.

Also optional, so approved pages keep their defaults: `CommercialServices` wording and topic,
`ArticlePreview` `showCover` and `as`, unlinked `CapabilityRows`, an FAQ answer link and a
`pricing` section link.
