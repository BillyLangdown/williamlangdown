import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      // Design system tokens. Specifications: DESIGN_SYSTEM.md
      fontSize: {
        hero: ['clamp(1.95rem, 2.9vw, 3.4rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'home-hero': ['clamp(2.375rem, 3.55vw, 4.25rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        'home-hero-wide': ['clamp(2.75rem, 4.5vw, 5.75rem)', { lineHeight: '1.04', letterSpacing: '-0.03em' }],
        page: ['clamp(2.25rem, 1.5rem + 2.5vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        section: ['clamp(1.875rem, 1.25rem + 1.95vw, 2.75rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        title: ['clamp(1.375rem, 1.2rem + 0.4vw, 1.5rem)', { lineHeight: '1.22', letterSpacing: '-0.01em' }],
        // Functional components (Plus Jakarta Sans). DESIGN_SYSTEM.md.
        figure: ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        price: ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'card-title': ['1.25rem', { lineHeight: '1.3' }],
        'panel-title': ['1.125rem', { lineHeight: '1.375' }],
        // Long form reading on article pages: 17px rising to 18px.
        article: ['clamp(1.0625rem, 1.02rem + 0.2vw, 1.125rem)', { lineHeight: '1.7' }],
        'article-heading': ['clamp(1.5rem, 1.3rem + 0.7vw, 1.75rem)', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        meta: ['0.8125rem', { lineHeight: '1.4' }],
        quote: ['clamp(1.25rem, 1rem + 0.8vw, 1.5rem)', { lineHeight: '1.5' }],
        label: ['1rem', { lineHeight: '1.375' }],
        lead: ['clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)', { lineHeight: '1.6' }],
        body: ['1rem', { lineHeight: '1.625' }],
        list: ['0.9375rem', { lineHeight: '1.5' }],
        support: ['0.875rem', { lineHeight: '1.6' }],
        caption: ['0.75rem', { lineHeight: '1.5' }],
      },
      // Responsive values live in the CSS variables in app/globals.css.
      spacing: {
        gutter: 'var(--gutter)',
        grid: 'var(--grid-gap)',
        section: 'var(--space-section)',
        'section-compact': 'var(--space-section-compact)',
      },
      // Each width is the content width; the gutter is added outside it.
      maxWidth: {
        wide: 'calc(1440px + 2 * var(--gutter))',
        standard: 'calc(1120px + 2 * var(--gutter))',
        reading: 'calc(768px + 2 * var(--gutter))',
      },
      borderRadius: {
        control: '6px',
        surface: '8px',
      },
      colors: {
        // Brand palette: warm bone environment, midnight navy for strong
        // typography/graphic fields, burnt terracotta as a graphic-design
        // accent (not a marketing CTA colour), stone as supporting neutral.
        bone: '#F6F3EE',
        'bone-deep': '#ECE6D9',
        navy: '#10233F',
        'navy-deep': '#0A1830',
        charcoal: '#2B2B2B',
        terracotta: '#C1613D',
        stone: '#A8A8A0',

        // Semantic aliases so existing components re-theme automatically.
        ink: '#10233F',
        secondary: '#4A463F',
        tertiary: '#8C887D',
        surface: '#F6F3EE',
        subtle: '#ECE6D9',
        'border-light': '#DEDACC',
        accent: '#C1613D',

        // Existing shades, named so they are not typed as raw hex values.
        paper: '#FCFBF8', // informational panel surface
        'terracotta-deep': '#994525', // small terracotta text on light
        'terracotta-light': '#DB7C58', // terracotta on navy
      },
    },
  },
  plugins: [typography],
}

export default config
