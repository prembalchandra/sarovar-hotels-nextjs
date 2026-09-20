import BrandsHeroAreaAboutHeroArea from "./sections/BrandsHeroAreaAboutHeroArea";
import MediaTabsection from "@/components/Common/MediaTabsection";
import AboutMediaSection from "./sections/AboutMediaSection";
import MediaContactSection from "./sections/MediaContactSection";

export const metadata = {
  title: "Media Download Center",
  description: "Media Download Center - Sarovar Hotels",
};

export default function MediaContactsPage() {
  return (
    <>
      <BrandsHeroAreaAboutHeroArea />
      <MediaTabsection />
      <AboutMediaSection />
      <MediaContactSection />
    </>
  );
}