import JourneySectionCommon from "@/components/Common/JourneySectionCommon";

export default function ExploreInternational() {
    return (
        <JourneySectionCommon
            image="/assets/images/discover-International-destinations.jpg"
            title={
                <>
                  Discover International Destinations

                </>
            }
            description="Explore exceptional stays across inspiring international destinations worldwide."
            buttonText="Explore Hotels"
            buttonLink="/explore-hotels"
        />
    );
}
