import BrandsHeroAreaAboutHeroArea from "./sections/BrandsHeroAreaAboutHeroArea";
import MeetingsArea from "./sections/MeetingsArea";
import MediaResourcesSectionOffersSection from "./sections/MediaResourcesSectionOffersSection";
import HotelSec from "./sections/HotelSec";
import CommunityImpactSection from "./sections/CommunityImpactSection";
import OurgreenHotels from "./sections/OurgreenHotels";

import JourneySectionArea from "./sections/JourneySectionArea";
import FqaSectionArea from "./sections/FqaSectionArea";

export const metadata = {
  title: "sustainability",
  description: "sustainability - Sarovar Hotels",
};

export default function SustainabilityPage() {
  return (
    <>
      <BrandsHeroAreaAboutHeroArea />
      <MeetingsArea />
      <MediaResourcesSectionOffersSection />
      <HotelSec />
      <CommunityImpactSection />
      <OurgreenHotels/>
      <JourneySectionArea />
      <FqaSectionArea />
    </>
  );
}
