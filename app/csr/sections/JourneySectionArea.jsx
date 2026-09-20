import JourneySectionCommon from "@/components/Common/JourneySectionCommon";

export default function JourneySectionArea() {
    return (
        <JourneySectionCommon
            image="/assets/images/crr-banner-img.png"
            title={
                <>
                    Together, We Can  Create Lasting Change
                </>
            }
            description="Together, creating a more sustainable and inclusive future."
            buttonText="Partner With Us"
            buttonLink="/partner"
        />
    );
}
