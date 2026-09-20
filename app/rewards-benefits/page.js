import RewardsBenefitsHeroSection from "./sections/RewardsBenefitsHeroSection";
import RewaedTabsSection from "@/app/rewards/sections/RewaedTabsSection";
import RewardsBenefitsTiers from "./sections/RewardsBenefitsTiers";

import RewardsBenefitsIntro from "./sections/RewardsBenefitsIntro";
import RewardsBenefitsComparison  from "./sections/RewardsBenefitsComparison"
import RewardsBenefitsDining from "./sections/RewardsBenefitsDining";
import RewardsBenefitsFaqSection from "./sections/RewardsBenefitsFaqSection";

export const metadata = {
  title: "Sarovar Rewards Benefits | More Benefits. Every Stay.",
  description:
    "Enjoy exclusive member rates, rewards and benefits designed to make every stay more rewarding.",
};

export default function RewardsBenefitsPage() {
  return (
    <>
      <RewardsBenefitsHeroSection />
      <RewaedTabsSection />
      <RewardsBenefitsTiers />
      <RewardsBenefitsIntro />
      <RewardsBenefitsComparison/>
      <RewardsBenefitsDining />
      <RewardsBenefitsFaqSection />
    </>
  );
}
