import JourneySectionCommon from "@/components/Common/JourneySectionCommon";

export default function JourneySectionArea() {
    return (
        <JourneySectionCommon
            image="/assets/images/travel-tips-banner-buttom.png"
            title={
                <>
                    Together, We Can Make
                    Every Stay More Sustainable
                </>
            }
            description="Travel responsibly and create a positive impact with every stay."
            buttonText="Explore Hotels"
            buttonLink="/indai"
        />
    );
}
