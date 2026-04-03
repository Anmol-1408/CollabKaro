import React from 'react'

import { CinematicHero } from "@/app/services/graphic-design/hero";

function graphicDesign() {
  return (
    <div className="overflow-x-hidden w-full min-h-screen">
      <CinematicHero
        brandName="Studio"
        tagline1="Design that makes"
        tagline2="brands impossible to ignore."
        cardHeading="Graphic design with clarity and impact."
        cardDescription={
          <>
            We craft visual identities, campaign assets, social graphics, and
            print-ready designs that help your brand look consistent and
            memorable across every touchpoint.
          </>
        }
        metricLabel="Design Quality"
        ctaHeading="Build visuals that convert attention."
        ctaDescription="From brand systems to campaign creative, we design assets that feel polished, purposeful, and built for results."
      />
    </div>
  )
}

export default graphicDesign


