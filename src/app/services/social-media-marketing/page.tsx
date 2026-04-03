import React from 'react'
import { Hero } from "@/components/hero-1";
import { TextParallaxContentExample } from '@/components/text-parallax-content-scroll';



function socialMediaMarketing() {
  return (
    <div className="overflow-x-hidden w-full min-h-screen">
      <Hero
        title="Turn social attention into measurable growth"
        subtitle="We build social media campaigns that sharpen your brand voice, grow your audience, and convert engagement into qualified leads."
        eyebrow="Social Media Marketing"
        ctaLabel="Book a Strategy Call"
        ctaHref="/contact-us"
        eyebrowHref="/contact-us"
      />

      <TextParallaxContentExample />

    </div>
  )
}

export default socialMediaMarketing