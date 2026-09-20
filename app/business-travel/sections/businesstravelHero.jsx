import React from 'react'
import CommonHero from "@/components/Common/CommonHero";

function businesstravelHero() {
    return (
         <CommonHero
             alt="Business Travel"
             eyebrow="Business Travel"
             image="/assets/images/metting-banner-img.png"
             title={"Business Travel With Better Focus."}
             description="Stay close to key business districts with reliable service, meeting spaces and everything needed for productive travel."
             primaryAction={{ href: "/contact-us", label: "Call Now" }}
           />
    )
}

export default businesstravelHero
