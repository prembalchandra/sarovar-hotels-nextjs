import HomeHeroSection from "./home-sections/HomeHeroSection";
import DestinationsArea from "./home-sections/DestinationsArea";
import StayInspired from "./home-sections/StayInspired";
import VideoShowcaseArea from "./home-sections/VideoShowcaseArea";
import OffersSection from "./home-sections/OffersSection";
import WeddingHero from "./home-sections/WeddingHero";
import UnbeatableValueSectionOffersSection from "./home-sections/UnbeatableValueSectionOffersSection";
import PerfectEventArea from "./home-sections/PerfectEventArea";
import BrandsSection from "./home-sections/BrandsSection";
import InstagramSection from "./home-sections/InstagramSection";

export const metadata = {
  title: "Home pages",
  description: "Home pages - Sarovar Hotels",
};

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <DestinationsArea />
      <StayInspired />
      <VideoShowcaseArea />
      <OffersSection />
      <WeddingHero />
      <UnbeatableValueSectionOffersSection />
      <PerfectEventArea />
      <BrandsSection />
      <InstagramSection />
    </>
  );
}
