# Website design rules (mandatory)

These apply to all design and front-end work on williamlangdown.com. They are
**provisional** until William has visually approved the homepage experiment.

Before any visual change, read `DESIGN_SYSTEM.md`, `DESIGN_PATTERNS.md` and
`BRAND_GUIDELINES.md`. The homepage is the visual reference.

1. Use the existing Tailwind tokens, `components/system/` primitives (`Container`,
   `SectionHeading`, `TextLink`, `Arrow`, `styles.ts`) and documented layout patterns.
2. Keep brand presentation and functional interface separate (`DESIGN_SYSTEM.md`).
   Functional components use Plus Jakarta Sans, rounded tokens and real
   buttons. Clay is a reference for framing, margins and imagery, not for UI components.
3. Do not introduce arbitrary type sizes, spacing, colours, raw hex values, radii,
   shadows, container widths or component styles. Do not start a second styling system.
4. Any new token, pattern, component style or animation must be identified as new,
   explained, and approved by William before it is used or added to these documents.
5. Do not invent a new layout to make a section or page look different.
6. Keep the navy, terracotta and bone palette, Fraunces and Plus Jakarta Sans, the brand
   textures, supplied imagery and genuine photography (`BRAND_GUIDELINES.md`).
7. Do not rewrite copy, reorder or remove sections, or change prices as part of design work.
8. No eyebrow headings, uppercase category labels, decorative numbering or em dashes.
9. `CTABanner` and `Footer` are shared. Their new layout is opt-in through `system`; only
   migrate a page when asked to work on that page.
10. Verify rendered output at 1440, 1280, 768 and 390px: edges, overflow, keyboard focus
   and existing interactions. Run `npx tsc --noEmit` and `npm run build`.
11. Existing pages that do not yet follow the system are not precedent. Follow the
    documents, not the older page.

Never commit, merge or deploy unless asked. Do not use git worktrees.
