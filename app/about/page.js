import BrandsHeroAreaAboutHeroArea from "./sections/BrandsHeroAreaAboutHeroArea";
import AboutTabsSection from "./sections/AboutTabsSection";
import MeetingsArea from "./sections/MeetingsArea";
import PurposeSection from "./sections/PurposeSection";
import AboutPhilosophyArea from "./sections/AboutPhilosophyArea";

export const metadata = {
  title: "Home pages",
  description: "Home pages - Sarovar Hotels",
};

export default function AboutPage() {
  return (
    <>
      <BrandsHeroAreaAboutHeroArea />
      <AboutTabsSection />
      <MeetingsArea />
      <PurposeSection />
      <AboutPhilosophyArea />
    </>
  );
}
