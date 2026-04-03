import React from 'react'
import { Hero } from "@/components/hero-1";
import { TextParallaxContentExample } from '@/app/services/offline-marketing/text-scroll';


function offlineMarketing() {
  return (
    <div className="overflow-x-hidden w-full min-h-screen">
      <Hero
        title="Drive local awareness with offline campaigns that stick"
        subtitle="We design print, event, direct mail, and on-the-ground marketing that builds trust, boosts visibility, and turns attention into action."
        eyebrow="Offline Marketing"
        ctaLabel="Request a Campaign Plan"
        ctaHref="/contact-us"
        eyebrowHref="/contact-us"
      />

      <TextParallaxContentExample />

    </div>
  )
}

export default offlineMarketing


