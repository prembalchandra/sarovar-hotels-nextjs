import RewardsRedeemHerosection from "./sections/RewardsRedeemHerosection";
import RewaedTabsSection from "@/app/rewards/sections/RewaedTabsSection";
import RewardsRedeemSarovaHotelSection from "./sections/RewardsRedeemSarovaHotelSection";
import RewardsRedeemOptionsSection from "./sections/RewardsRedeemOptionsSection";
import RewardsRedeemSarovarsection from "./sections/RewardsRedeemSarovarsection";
import RewardsRedeemFqasection from "./sections/RewardsRedeemFqasection";

export const metadata = {
  title: "Sarovar Rewards Redeem",
  description: "Redeem your points for stays, dining, upgrades and more.",
};

export default function RewardsRedeemPage() {
  return (
    <>
      <RewardsRedeemHerosection />
      <RewaedTabsSection />
      <RewardsRedeemSarovaHotelSection />
      <RewardsRedeemOptionsSection />
      <RewardsRedeemSarovarsection />
      <RewardsRedeemFqasection />
    </>
  );
}
