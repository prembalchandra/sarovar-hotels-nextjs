import BrandsHeroArea from "./sections/BrandsHeroArea";
import HotelSec from "./sections/HotelSec";
import SarovarOffersSectionAreaInstagramSection from "./sections/SarovarOffersSectionAreaInstagramSection";
import JourneySectionArea from "./sections/JourneySectionArea";

export const metadata = {
  title: "Document",
  description: "Document - Sarovar Hotels",
};

export default function OurOfferPage() {
  return (
    <>
      <BrandsHeroArea />
      <HotelSec />
      <SarovarOffersSectionAreaInstagramSection />
      <JourneySectionArea />
    </>
  );
}
