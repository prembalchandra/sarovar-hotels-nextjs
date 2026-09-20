import BrandsHeroAreaAboutHeroArea from "./sections/BrandsHeroAreaAboutHeroArea";
import MediaTabsection from "@/components/Common/MediaTabsection";
import MeetingsArea from "./sections/MeetingsArea";
import AnnouncementsSectionOffersSection from "./sections/AnnouncementsSectionOffersSection";

export const metadata = {
  title: "Media Download Center",
  description: "Media Download Center - Sarovar Hotels",
};

export default function MediaDownloadCenterPage() {
  return (
    <>
      <BrandsHeroAreaAboutHeroArea />
       <MediaTabsection />
      <MeetingsArea />
      <AnnouncementsSectionOffersSection />
    </>
  );
}
