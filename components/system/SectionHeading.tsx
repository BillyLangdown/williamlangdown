const sizes = {
  /** A page's H1, or the one or two statements that lead a page. */
  page: 'text-page',
  section: 'text-section',
}

/**
 * Left aligned heading with optional supporting text and one action.
 * onImage is for navy or textured backgrounds from md, over bone on mobile.
 * centered centres the heading and intro; without it they are left aligned.
 */
export default function SectionHeading({
  id,
  title,
  intro,
  action,
  size = 'section',
  onImage = false,
  centered = false,
}: {
  id: string
  title: string
  intro?: string
  action?: React.ReactNode
  size?: keyof typeof sizes
  onImage?: boolean
  centered?: boolean
}) {
  return (
    <div className={`flex flex-wrap items-end gap-x-8 gap-y-2 ${centered ? 'justify-center text-center' : 'justify-between'}`}>
      <div>
        <h2 id={id} className={`text-balance font-display text-ink ${sizes[size]} ${onImage ? 'md:text-bone' : ''}`}>
          {title}
        </h2>
        {intro && (
          <p className={`mt-3 max-w-2xl text-lead ${centered ? 'mx-auto ' : ''}${onImage ? 'text-ink md:text-bone/85' : 'text-secondary'}`}>{intro}</p>
        )}
      </div>
      {action}
    </div>
  )
}
