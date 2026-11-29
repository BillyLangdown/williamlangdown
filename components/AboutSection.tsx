'use client'

import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import BackgroundWord from '@/components/BackgroundWord'
import Container from '@/components/system/Container'
import TextLink from '@/components/system/TextLink'
import { gridClass } from '@/components/system/styles'

export default function AboutSection() {
  return (
    <section data-nav-theme="dark" className="relative z-10 overflow-hidden bg-navy py-gutter">
      <BackgroundWord word="About" color="#F6F3EE" opacity={0.045} parallax className="top-8 right-0 md:top-10" />
      <Container width="wide" className="relative z-10">
        <div className={`${gridClass} gap-y-8 md:items-center`}>
        <div className="relative w-full md:col-span-5" style={{ aspectRatio: '4 / 5' }}>
          <Image
            src="/images/portrait.jpg"
            alt="William Langdown"
            fill
            className="object-cover object-top"
            style={{ filter: 'grayscale(1) contrast(1.05) brightness(0.95)' }}
            sizes="(max-width: 767px) 100vw, 40vw"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(16,35,63,0.4) 0%, transparent 35%)' }} />
          <div className="absolute top-0 left-0 w-[3px] h-full bg-terracotta" />
        </div>

        <div className="py-8 md:col-span-7 md:col-start-6 md:py-0 lg:col-span-5 lg:col-start-7">
          <ScrollReveal>
            <p className="mb-4 text-support font-semibold text-bone/70">About</p>
            <h2 className="mb-4 text-balance font-display text-section text-bone">
              You work directly with me.
            </h2>
            <p className="mb-6 max-w-md text-body text-bone/75">
              I&apos;m an independent technology and digital consultant. My background is in software
              development, web development and design, including a degree in advertising and
              branding. Based in Taunton, Somerset, I work with local businesses and remotely across the UK. Every project is handled by me personally, from the first conversation to
              the finished work.
            </p>
            <TextLink href="/about" className="text-bone">
              More about me
            </TextLink>
          </ScrollReveal>
        </div>
        </div>
      </Container>
    </section>
  )
}
