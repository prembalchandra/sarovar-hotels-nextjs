import BrandsHeroArea from "./sections/BrandsHeroArea";
import MediaResourcesSectionOffersSection from "./sections/MediaResourcesSectionOffersSection";
import PurposeSection from "./sections/PurposeSection";
import HotelSecsOffersSection from "./sections/HotelSecsOffersSection";
import JourneySectionArea from "./sections/JourneySectionArea";
import FqaSectionArea from "./sections/FqaSectionArea";

export const metadata = {
  title: "crs",
  description: "crs - Sarovar Hotels",
};

export default function CsrPage() {
  return (
    <>
      <BrandsHeroArea />
      <MediaResourcesSectionOffersSection />
      <PurposeSection />
      <HotelSecsOffersSection />
      <JourneySectionArea />
      <FqaSectionArea />
    </>
  );
}
