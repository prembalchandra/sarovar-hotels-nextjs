import BrandsHeroArea from "./sections/BrandsHeroArea";
import HotelSec from "./sections/HotelSec";
import JourneyAreaOffersSection from "./sections/JourneyAreaOffersSection";

export const metadata = {
  title: "Document",
  description: "Document - Sarovar Hotels",
};

export default function ExperiencesPage() {
  return (
    <>
      <BrandsHeroArea />
      <HotelSec />
      <JourneyAreaOffersSection />
    </>
  );
}
