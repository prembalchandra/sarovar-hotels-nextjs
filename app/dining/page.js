import DiningHero from "./sections/DiningHero";
import DiningTabs from "./sections/DiningTabs";
import SignatureDining from "./sections/SignatureDining";
import DiningIntro from "./sections/DiningIntro";
import RestaurantBrands from "./sections/RestaurantBrands";
import DiningPromoBanner from "./sections/DiningPromoBanner";
import DiningExperience from "./sections/DiningExperience";

export const metadata = {
  title: "Dining",
  description: "Dining and food experiences at Sarovar Hotels.",
};

export default function DiningPage() {
  return (
    <>
      <DiningHero />
      <DiningTabs />
      <SignatureDining />
      <DiningIntro />
      <RestaurantBrands />
      <DiningPromoBanner />
      <DiningExperience />
    </>
  );
}
