// The only three page widths. All share the same outer gutter, so wide media
// and text columns stay related at every viewport. See DESIGN_SYSTEM.md.
const widths = {
  /** Large photographs, project imagery and video. */
  wide: 'max-w-wide',
  /** Most page sections. */
  standard: 'max-w-standard',
  /** Longer passages of text. */
  reading: 'max-w-reading',
}

export default function Container({
  width = 'standard',
  className = '',
  children,
}: {
  width?: keyof typeof widths
  className?: string
  children: React.ReactNode
}) {
  return <div className={`mx-auto w-full px-gutter ${widths[width]} ${className}`}>{children}</div>
}
