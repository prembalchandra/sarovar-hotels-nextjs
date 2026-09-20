import BrandsHeroAreaAboutHeroArea from "./sections/BrandsHeroAreaAboutHeroArea";
import MeetingsArea from "./sections/MeetingsArea";
import AboutMagicalreaOffersSection from "./sections/AboutMagicalreaOffersSection";

export const metadata = {
  title: "Home pages",
  description: "Home pages - Sarovar Hotels",
};

export default function LeisureHotelsPage() {
  return (
    <>
      <BrandsHeroAreaAboutHeroArea />
      <MeetingsArea />
      <AboutMagicalreaOffersSection />
    </>
  );
}
