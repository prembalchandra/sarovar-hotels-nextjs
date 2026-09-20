import WeekendGetawaysHero from "./sections/WeekendGetawaysHero";
import WeekendGetawaysChooseSarovar from "./sections/WeekendGetawaysChooseSarovar";
import WeekendGetawaysDestinations from "./sections/WeekendGetawaysDestinations";
import WeekendGetawaysFeatured from "./sections/WeekendGetawaysFeatured";

import WeekendMoods from "./sections/WeekendMoods";
import WeekendGetawaysBottom from "./sections/WeekendGetawaysbuttom";
import WeekendGetawaysFAQ from "./sections/WeekendGetawaysFAQ";

export const metadata = {
  title: "Weekend Getaways - Sarovar Hotels",
  description: "Discover weekend getaway hotels with Sarovar Hotels.",
};

export default function WeekendGetawaysPage() {
  return (
  <>
    <WeekendGetawaysHero />
        <WeekendGetawaysChooseSarovar />
        <WeekendGetawaysDestinations />
        <WeekendGetawaysFeatured/>
        <WeekendMoods/>
        <WeekendGetawaysBottom />
        <WeekendGetawaysFAQ />
  </>
  );
}
