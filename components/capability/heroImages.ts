import type { CapabilityKey } from '@/lib/capability/types'

/* Each photograph's crop and the soft pool of navy behind the text. These class
   names must stay in components/, which Tailwind scans. */
const pool = (strength: number) =>
  `radial-gradient(ellipse 58% 70% at 22% 50%, rgba(10,24,48,${strength}) 0%, rgba(10,24,48,${(strength * 0.82).toFixed(2)}) 55%, rgba(10,24,48,0) 100%)`

export const heroImages: Record<CapabilityKey, { src: string; position: string; shade: string }> = {
  // Routed curves; the dark upper left carries the text.
  workflowAutomation: { src: '/images/hero-capability-workflow-automation.webp', position: 'object-[60%_50%]', shade: pool(0.72) },
  // The bridge between two blocks, held to the right on narrow screens.
  softwareIntegrations: { src: '/images/hero-capability-software-integrations.webp', position: 'object-[62%_45%] lg:object-[50%_48%]', shade: pool(0.7) },
  // Layered vellum and its connecting line.
  aiImplementation: { src: '/images/hero-capability-ai-implementation.webp', position: 'object-[62%_40%] lg:object-[50%_36%]', shade: pool(0.74) },
  // The terracotta block fitted into the structure.
  customSoftware: { src: '/images/hero-capability-custom-software.webp', position: 'object-[64%_55%] lg:object-[50%_55%]', shade: pool(0.7) },
  // Layered sheets and grids; the navy lower left carries the text.
  spreadsheetReplacement: { src: '/images/hero-spreadsheet-replacement.webp', position: 'object-[72%_40%] lg:object-[50%_45%]', shade: pool(0.78) },
  // Overlapping sheets.
  webDigital: { src: '/images/hero-capability-web-digital.webp', position: 'object-[45%_45%] lg:object-[50%_45%]', shade: pool(0.76) },
}
