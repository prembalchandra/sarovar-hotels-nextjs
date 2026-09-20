import JourneySectionCommon from "@/components/Common/JourneySectionCommon";

export default function Destinationsbuttom() {
    return (
        <JourneySectionCommon
            className="contact-cta-section"
            containerClassName="contact-container"
            bannerClassName="contact-cta-banner"
            image="/assets/images/contact-us.png"
            subtitle="HOTEL DIRECTORY"
            title="Find Your Perfect Stay"
            description="Find the perfect Sarovar Hotels stay for business, leisure or pilgrimage."
            buttonText="Explore HOTEL DIRECTORY"
            buttonLink="/hotel-directory"
        />
    );
}