import BrandsHeroArea from "./sections/BrandsHeroArea";
import AboutTabsSection from "./sections/AboutTabsSection";
import LeadershipTeamSectionAreaMeetingsArea from "./sections/LeadershipTeamSectionAreaMeetingsArea";
import JourneySectionArea from "./sections/JourneySectionArea";

export const metadata = {
  title: "OUR TEAM",
  description: "OUR TEAM - Sarovar Hotels",
};

export default function OurTeamPage() {
  return (
    <>
      <BrandsHeroArea />
      <AboutTabsSection />
      <LeadershipTeamSectionAreaMeetingsArea />
      <JourneySectionArea />
    </>
  );
}
