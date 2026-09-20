import BusinessTravelHero from "./sections/businesstravelHero";
import ChooseSarovar from "./sections/ChooseSarovar";
import BusinessFriendlyDestinations from "./sections/BusinessFriendlyDestinations";
import BusinessTravelBottom from "./sections/businesstravelbuttom";
import BusinessTravelFAQ from "./sections/BusinessTravelFAQ";



export const metadata = {
  title: "Business Travel - Sarovar Hotels",
  description: "Find business hotels and meeting-ready stays with Sarovar Hotels.",
};
export default function BusinessTravelPage() {
  return (
    <>
      <BusinessTravelHero />
      <ChooseSarovar />
      <BusinessFriendlyDestinations />
      <BusinessTravelBottom />
      <BusinessTravelFAQ />
    </>
  );
}