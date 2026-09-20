import JourneySectionCommon from "@/components/Common/JourneySectionCommon";

export default function Destinationsbuttom() {
    return (
        <JourneySectionCommon
            image="/assets/images/travel-banner.png"
            title={
                <>
                    Wherever You Travel, Stay with Confidence

                </>
            }
            description="Experience warm hospitality across India and beyond"
            buttonText="Explore Hotels"
            buttonLink="/explore-hotels"
        />
    );
}
