import BrandsHeroAreaAboutHeroArea from "./sections/BrandsHeroAreaAboutHeroArea";
import MediaTabsection from "@/components/Common/MediaTabsection";
import PressReleaseSectionMeetingsArea from "./sections/PressReleaseSectionMeetingsArea";
import SaroverArea from "./sections/SaroverArea";
import MediaResourcesSectionOffersSection from "./sections/MediaResourcesSectionOffersSection";
import FqaSectionArea from "./sections/FqaSectionArea";

export const metadata = {
  title: "Media",
  description: "Media - Sarovar Hotels",
};

export default function MediaPage() {
  return (
    <>
      <BrandsHeroAreaAboutHeroArea />
       <MediaTabsection />
      <PressReleaseSectionMeetingsArea />
      <SaroverArea />
      <MediaResourcesSectionOffersSection />
      <FqaSectionArea />
    </>
  );
}
