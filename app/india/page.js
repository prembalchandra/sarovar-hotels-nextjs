import ExploreIndiaHero from "./sections/ExploreIndiaHero";
import ExploreIndiaGrid from "./sections/ExploreIndiaGrid";
import ExploreIndia from "./sections/ExploreIndia";


export const metadata = {
  title: "Explore India",
  description: "Explore Sarovar Hotels destinations across India.",
};

export default function ExploreIndiaPage() {
  return (
    <>
      <ExploreIndiaHero />
      <ExploreIndiaGrid />
      <ExploreIndia/>
    </>
  );
}
