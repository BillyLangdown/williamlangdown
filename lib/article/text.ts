import { isValidElement, type ReactElement, type ReactNode } from 'react'

export type Heading = { id: string; text: string; level: 2 | 3 }

export const slugify = (text: string) =>
  text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'section'

/** Stable anchors from the heading's own words; repeats get a suffix. */
export function anchorFor() {
  const used = new Map<string, number>()
  return (text: string) => {
    const base = slugify(text)
    const n = (used.get(base) ?? 0) + 1
    used.set(base, n)
    return n > 1 ? `${base}-${n}` : base
  }
}

const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length

/** At 220 words a minute, never less than one. */
export const readingMinutes = (words: number) => Math.max(1, Math.round(words / 220))

/** Long outlines keep to the main headings, so the list stays compact. */
export const contentsHeadings = (headings: Heading[]) =>
  headings.length > 12 ? headings.filter((h) => h.level === 2) : headings

/** A table of contents only helps when there is something to move around. */
export const showContents = (headings: Heading[], words: number) => headings.length >= 3 && words >= 600

/* ── Guides written in code ─────────────────────────────────────────── */

type AnyElement = ReactElement<{ children?: ReactNode; id?: string; rows?: ReactNode[][]; head?: ReactNode[] }>

export function plainText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(plainText).join('')
  if (isValidElement(node)) {
    const { children, rows, head } = (node as AnyElement).props
    const block = typeof node.type === 'string' && /^(p|li|h[2-4]|ul|ol)$/.test(node.type)
    return `${plainText(children)}${plainText(head)}${(rows ?? []).flat().map(plainText).join(' ')}${block ? ' ' : ''}`
  }
  return ''
}

export const wordsIn = (node: ReactNode) => countWords(plainText(node))

/* ── Sanity Portable Text ───────────────────────────────────────────── */

type Block = { _type: string; _key?: string; style?: string; listItem?: string; children?: { text?: string }[] }

export const blockText = (b: Block) => (b.children ?? []).map((c) => c.text ?? '').join('')

export const wordsInBlocks = (blocks: Block[]) => countWords(blocks.map(blockText).join(' '))

/** Headings with anchors, keyed by block. A post written only with H3 headings
    is raised a level so the outline does not skip from the H1. This changes how
    it is shown, not the CMS document. */
export function outline(blocks: Block[]) {
  const raise = !blocks.some((b) => b.style === 'h2') && blocks.some((b) => b.style === 'h3')
  const anchor = anchorFor()
  const byKey: Record<string, Heading> = {}
  const headings: Heading[] = []
  for (const b of blocks) {
    const level = b.style === 'h2' || (raise && b.style === 'h3') ? 2 : b.style === 'h3' ? 3 : null
    const text = blockText(b).trim()
    if (!level || !text || !b._key) continue
    const heading = { id: anchor(text), text, level } as Heading
    byKey[b._key] = heading
    headings.push(heading)
  }
  return { byKey, headings }
}

/** Retired paths still written in published posts go straight to their replacement. */
const RETIRED: Record<string, string> = { '/pricing': '/services', '/services/technology-consultation': '/services/technology-support', '/business-automation-review': '/services/business-systems-review' }

/** Own-site links as written in the CMS (often with www) become internal paths. */
export function internalHref(href: string) {
  const path = href.replace(/^https?:\/\/(www\.)?williamlangdown\.com(?=\/|$)/, '') || '/'
  return RETIRED[path] ?? path
}
