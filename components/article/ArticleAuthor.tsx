import Image from 'next/image'
import TextLink from '@/components/system/TextLink'

/** The one author description used by every article. */
export default function ArticleAuthor() {
  return (
    <aside aria-label="About the author" className="mt-12 flex flex-col gap-4 border-t border-ink/15 pt-8 sm:flex-row sm:gap-6">
      <Image src="/images/portrait.jpg" alt="William Langdown" width={96} height={96} sizes="96px" className="h-24 w-24 shrink-0 rounded-surface object-cover object-[50%_20%] grayscale" />
      <div>
        <p className="text-panel-title font-semibold text-ink">William Langdown</p>
        <p className="mt-2 text-body text-secondary">
          William Langdown is an independent business and technology consultant based in Somerset, helping businesses
          understand their requirements, improve processes and implement suitable technology.
        </p>
        <TextLink href="/about" className="mt-2 text-ink">
          More about me
        </TextLink>
      </div>
    </aside>
  )
}
