import RewardsEarnHeroSection from "./sections/RewardsEarnHeroSection";
import RewaedTabsSection from "@/app/rewards/sections/RewaedTabsSection";
import RewardsEarnWaysSlider from "./sections/RewardsEarnWaysSlider";
import RewardEarnStepsSection from "./sections/RewardEarnStepsSection";
import RewardsEveryMomentCounts from "./sections/RewardsEveryMomentCounts";
import RewardEarnFaqSection from "./sections/RewardEarnFaqSection";

export const metadata = {
  title: "Sarovar Rewards Earn",
  description: "Earn points on stays, dining and more with Sarovar Rewards.",
};

export default function RewardsEarnPage() {
  return (
    <>
      <RewardsEarnHeroSection />
      <RewaedTabsSection />
      <RewardsEarnWaysSlider />
      <RewardEarnStepsSection />
      <RewardsEveryMomentCounts />
      <RewardEarnFaqSection />
    </>
  );
}
