import React from 'react'
import CommonHero from "@/components/Common/CommonHero";

function NewUpcomingHotelsHero() {
    return (
        <CommonHero
            alt="New & Upcoming Hotels"
            eyebrow="New & Upcoming Hotels"
            image="/assets/images/explore-new-hotels-banner.png"
            title={"Experience the Newest Chapter of Sarovar Hotels"}
            description="Discover our latest hotels, thoughtfully crafted for memorable stays and exceptional hospitality."
            primaryAction={{ href: "/explore-hotels", label: "Explore New Hotels" }}
        />
    )
}

export default NewUpcomingHotelsHero
