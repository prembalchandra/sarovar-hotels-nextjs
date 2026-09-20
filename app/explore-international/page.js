import ExploreInternationalHero from "./sections/ExploreInternationalHero";
import ExploreInternationalGrid from "./sections/ExploreInternationalGrid";
import ExploreInternational from "./sections/ExploreInternational";

export const metadata = {
  title: "Explore International",
  description: "Explore Sarovar Hotels international destinations.",
};

export default function ExploreInternationalPage() {
  return (
    <>
      <ExploreInternationalHero />
      <ExploreInternationalGrid />
      <ExploreInternational/>
    </>
  );
}
