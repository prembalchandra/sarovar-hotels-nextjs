import TravelTipsHero from "./sections/TravelTipsHero"
import TravelTipsHotelExperience from "./sections/TravelTipsHotelExperience"
import TravelTipsAwaits from "./sections/TravelTipsAwaits"
import TravelTipsbuttom from "./sections/TravelTipsbuttom"
import TravelTipsFaq from "./sections/TravelTipsFaq"



export const metadata = {
  title: "Travel Tips - Sarovar Hotels",
  description: "Read travel tips and stay inspiration from Sarovar Hotels.",
};

export default function TravelTipsPage() {
  return (
    <>
    <TravelTipsHero/>
      <TravelTipsHotelExperience />
      <TravelTipsAwaits/>
      <TravelTipsbuttom/>
      <TravelTipsFaq/>

    </>
  );
}
