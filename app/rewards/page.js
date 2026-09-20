import RewardsHero from "./sections/RewardsHero";
import RewaedTabsSection from "./sections/RewaedTabsSection";
import RewardHowWorks from "./sections/RewardHowWorks";

import RewardHowWorksData from "./sections/RewardHowWorksData";
import RewardsOffersSection from "./sections/RewardsOffersSection";

import RewardsFaqSection from "./sections/RewardsFaqSection";


export const metadata = {
  title: "Sarovar Rewards | Stay More. Earn More. Enjoy More.",
  description:
    "Unlock a world of rewards, privileges and exclusive experiences with Sarovar Rewards.",
};

export default function RewardsPage() {
  return (
    <>
      <RewardsHero />
      <RewaedTabsSection />
      <RewardHowWorks />
      <RewardsOffersSection />
       <RewardHowWorksData />
      <RewardsFaqSection />
    </>
  );
}
