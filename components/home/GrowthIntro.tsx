import Image from 'next/image'
import { Clock3, Sheet, Signpost, Unplug } from 'lucide-react'
import Container from '@/components/system/Container'
import TextLink from '@/components/system/TextLink'
import { gridClass } from '@/components/system/styles'

const areas = [
  { Icon: Clock3, title: 'Everyday processes', body: 'Reducing repetitive work and unnecessary admin.' },
  { Icon: Unplug, title: 'Business software', body: 'Getting your existing systems working together.' },
  { Icon: Sheet, title: 'Internal systems', body: 'Improving spreadsheets, tools and outdated processes.' },
  { Icon: Signpost, title: 'Technology advice', body: 'Working out what you need and what you don’t.' },
]

/* Personal introduction and the areas I help with. Mounted by Hero.tsx: on
   bone on mobile, over the pinned hero image from md up. On phones the
   order is portrait, heading, biography, cards, with the portrait on the left
   and the About link on the right. From md the portrait moves
   into its own column; the two flexible rows keep the heading and cards
   together and centred against it. */
export default function GrowthIntro() {
  return (
    <Container>
      <div className={`${gridClass} md:grid-rows-[1fr_auto_auto_1fr]`}>
        <h2 className="order-2 md:order-none mt-8 max-w-[19ch] text-balance font-display text-page text-ink md:col-span-8 md:col-start-5 md:row-start-2 md:mt-0 md:text-bone lg:col-span-7 lg:col-start-6">
          I help businesses solve problems with technology.
        </h2>

        <figure className="contents md:flex md:flex-col md:col-span-4 md:col-start-1 md:row-span-4 md:row-start-1 md:mt-0 md:self-center">
          {/* The arched crop first used in the hero. Left aligned on phones. */}
          <div className="relative order-1 md:order-none aspect-[5/6] w-[62%] max-w-[15rem] shrink-0 overflow-hidden rounded-b-surface rounded-t-full bg-bone md:w-full md:max-w-none">
            <Image
              src="/images/portrait.jpg"
              alt="William Langdown"
              fill
              sizes="(min-width: 1184px) 352px, (min-width: 768px) 30vw, 240px"
              className="object-cover object-[50%_20%]"
            />
          </div>
          <figcaption className="order-3 md:order-none mt-4 md:mt-6">
            <p className="text-body text-ink md:text-bone/85">
              I&rsquo;m an independent technology consultant based in Somerset. I work with businesses across the UK,
              helping them work through technical problems and find solutions that make sense for the way they operate.
            </p>
            <div className="mt-2 flex justify-end md:justify-start">
              <TextLink href="/about" className="text-ink md:text-bone">
                More about me
              </TextLink>
            </div>
          </figcaption>
        </figure>

        <div className="order-4 md:order-none mt-8 md:col-span-8 md:col-start-5 md:row-start-3 lg:col-span-7 lg:col-start-6">
          {/* Informational only, so no hover or pointer treatment. Icon and
              heading share a row; the description spans the card beneath. */}
          <ul className="grid grid-cols-1 gap-grid min-[480px]:grid-cols-2 md:gap-4">
            {areas.map(({ Icon, title, body }) => (
              <li
                key={title}
                className="rounded-surface border-[0.5px] border-ink/10 bg-white p-4 md:border-bone/[0.16] md:bg-bone/[0.07] lg:p-6 md:shadow-[inset_0_1px_0_rgba(246,243,238,0.12)] md:backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-control bg-terracotta/[0.14] md:bg-terracotta/[0.18]">
                    <Icon size={18} strokeWidth={1.75} className="text-terracotta md:text-terracotta-light" />
                  </span>
                  <h3 className="font-sans text-label font-semibold text-ink md:text-bone">{title}</h3>
                </div>
                <p className="mt-3 text-support text-secondary md:text-bone/75">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  )
}
