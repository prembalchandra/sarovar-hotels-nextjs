import BrandsHeroArea from "./sections/BrandsHeroArea";
import AboutTabsSection from "./sections/AboutTabsSection";
import DiscoverSectionAreaInstagramSection from "./sections/DiscoverSectionAreaInstagramSection";
import PeopleBehindSection from "./sections/PeopleBehindSection";

export const metadata = {
  title: "OUR BRANDS",
  description: "OUR BRANDS - Sarovar Hotels",
};

export default function OurBrandsPage() {
  return (
    <>
      <BrandsHeroArea />
      <AboutTabsSection />
      <DiscoverSectionAreaInstagramSection />
      <PeopleBehindSection />
    </>
  );
}
