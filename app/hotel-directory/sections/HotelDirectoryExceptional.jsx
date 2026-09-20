import JourneySectionCommon from "@/components/Common/JourneySectionCommon";

export default function HotelDirectoryExceptional() {
    return (
        <JourneySectionCommon
            image="/assets/images/hotel-directory-buttom-banner.png"
            title={
                <>
                 Your Next Stay Starts Here
                </>
            }
            description="Discover exceptional stays at the best available rates."
            buttonText="Explore Hotels"
            buttonLink="/explore-hotels"
        />
    );
}
