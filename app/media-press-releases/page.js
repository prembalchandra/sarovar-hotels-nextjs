import BrandsHeroAreaAboutHeroArea from "./sections/BrandsHeroAreaAboutHeroArea";
import MediaTabsection from "@/components/Common/MediaTabsection";
import MeetingsArea from "./sections/MeetingsArea";
import AnnouncementsSectionOffersSection from "./sections/AnnouncementsSectionOffersSection";

export const metadata = {
  title: "Media & Press Releases",
  description: "Media & Press Releases - Sarovar Hotels",
};

export default function MediaPressReleasesPage() {
  return (
    <>
      <BrandsHeroAreaAboutHeroArea />
     <MediaTabsection />
      <MeetingsArea />
      <AnnouncementsSectionOffersSection />
    </>
  );
}
