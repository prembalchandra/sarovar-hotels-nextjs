import React from 'react'
import CommonHero from "@/components/Common/CommonHero";

function FamilyHolidaysHero() {
    return (
        <CommonHero
            alt="Family Holidays"
            eyebrow="Family Holidays"
            image="/assets/images//family-holidays-banner.png"
            title={"Memories that last a lifetime"}
            description="Enjoy memorable family getaways with comfort and warm hospitality."
            primaryAction={{ href: "/contact-us", label: "Call Now" }}
        />
    )
}

export default FamilyHolidaysHero
