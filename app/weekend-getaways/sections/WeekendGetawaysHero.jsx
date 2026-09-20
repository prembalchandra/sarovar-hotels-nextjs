import React from 'react'
import CommonHero from "@/components/Common/CommonHero";

function WeekendGetawaysHero() {
    return (
           <CommonHero
      alt="Weekend Getaways"
      eyebrow="Weekend Getaways"
      image="/assets/images/weekend-getaways-banner.png"
      title={"Weekend Getaways Worth Taking."}
      description="Find easy escapes for short breaks, relaxed stays and memorable weekends across Sarovar Hotels."
      primaryAction={{ href: "/explore-hotels", label: "View Offers" }}
    />
    )
}

export default WeekendGetawaysHero
