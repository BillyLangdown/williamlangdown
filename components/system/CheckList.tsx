/** Terracotta ticks, as on the commercial cards. onNavy is for the navy surface. */
export default function CheckList({
  items,
  onNavy = false,
  className = 'space-y-2',
}: {
  items: string[]
  onNavy?: boolean
  className?: string
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className={`flex gap-2 text-sm leading-normal ${onNavy ? 'text-bone' : 'text-ink'}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className={`mt-[0.3em] shrink-0 ${onNavy ? 'text-terracotta-light' : 'text-terracotta'}`}>
            <path d="M1.5 6.5 4.5 9.5 10.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  )
}
