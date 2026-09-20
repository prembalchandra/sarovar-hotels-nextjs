


import JourneySectionCommon from "@/components/Common/JourneySectionCommon";

export default function RewardsOffersSection() {
    return (
        <JourneySectionCommon
            image="/assets/images/rewards-offers-banner.png"
            subtitle="MEMBER-ONLY OFFERS"
            title={
                <>
                    Exclusive Offers, Just for You
                </>
            }
            description="Unlock special offers and promotions created exclusively for Sarovar Rewards members."
            buttonText="VIEW OFFERS"
            buttonLink="/our-offer"
        />
    );
}
