import React from 'react';
import CommonHero from "@/components/Common/CommonHero";

function HotelDirectorySectionHero() {
    return (
        <CommonHero
            alt="Hotel Directory"
            eyebrow="HOTEL DIRECTORY"
            image="/assets/images/stay-banner-bg.png"
            title="Complete Sarovar Hotels & Resorts Directory"
            description="Explore our full network of hotels, resorts, and premier destinations across India and International locations."
            primaryAction={{ href: "/hotels", label: "View All Hotels" }}
        />
    );
}

export default HotelDirectorySectionHero;
