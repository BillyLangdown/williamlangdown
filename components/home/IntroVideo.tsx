'use client'

import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import Container from '@/components/system/Container'
import Arrow from '@/components/system/Arrow'
import { textLinkClass } from '@/components/system/styles'
import BookingCta from '@/components/booking/BookingCta'
import { gtagEvent } from '@/lib/gtag'

// One place to change if the video moves to other hosting. Keep the captions on
// this site: captions served from another domain also need CORS set up.
const VIDEO_SRC = '/videos/homepage-graphics-v1.mp4'
const CAPTIONS_SRC = '/videos/homepage-graphics-v1.vtt'
const POSTER_SRC = '/images/homepage-video-poster.webp'
const VIDEO_NAME = 'homepage_intro'

/* The spoken introduction. Nothing but the poster downloads until the visitor
   presses play. It plays with sound in the browser's own player. Captions are off until the
   viewer turns them on there.
   Self-contained: move or delete its one line in app/page.tsx. */
export default function IntroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const reported = useRef(new Set<string>())

  // Each milestone is sent once per visit, and only with analytics consent.
  const report = (event: string, percent: number) => {
    const key = `${event}-${percent}`
    if (reported.current.has(key)) return
    reported.current.add(key)
    gtagEvent(event, { video_title: VIDEO_NAME, video_percent: percent })
  }

  const start = () => {
    const video = ref.current
    if (!video) return
    setStarted(true)
    video.focus()
    video.play().catch(() => {})
  }

  return (
    <section data-nav-theme="light" aria-labelledby="intro-video-heading" className="relative z-10 bg-bone pt-section-compact lg:py-6">
      <h2 id="intro-video-heading" className="sr-only">
        A short introduction from William
      </h2>
      <Container>
        {/* From lg the width is also capped by the window height, so the video
            and its link always fit on one screen. */}
        <div className="lg:mx-auto lg:max-w-[calc((100svh_-_11rem)*16/9)]">
        <div data-nav-theme="dark" className="relative aspect-video w-full bg-navy">
          <video
            ref={ref}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            preload="none"
            playsInline
            controls={started}
            tabIndex={started ? 0 : -1}
            className="h-full w-full"
            onPlay={() => {
              setStarted(true)
              report('video_start', 0)
            }}
            onTimeUpdate={(e) => {
              const { currentTime, duration } = e.currentTarget
              for (const mark of [25, 50, 75]) {
                if (currentTime / duration >= mark / 100) report('video_progress', mark)
              }
            }}
            onEnded={() => report('video_complete', 100)}
          >
            <track kind="captions" src={CAPTIONS_SRC} srcLang="en" label="English" />
          </video>

          {!started && (
            // The whole poster is the target. The label sits bottom left, clear of the face.
            <button
              type="button"
              onClick={start}
              className="group absolute inset-0 flex items-end justify-start p-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy md:p-6"
            >
              <span className="inline-flex min-h-12 items-center gap-3 rounded-control bg-bone px-4 py-3 text-support font-semibold text-navy transition-colors group-hover:bg-bone-deep md:px-6">
                <Play size={16} aria-hidden="true" className="fill-navy text-navy" />
                Play introduction (52 sec)
              </span>
            </button>
          )}
        </div>
        <div className="mt-4 flex justify-end">
          <BookingCta location="home_video" className={`group inline-flex min-h-11 items-center gap-2 text-support text-ink ${textLinkClass}`}>
            <Arrow className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
          </BookingCta>
        </div>
        </div>
      </Container>
    </section>
  )
}
