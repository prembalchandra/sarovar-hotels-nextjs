import { Suspense } from "react";
import ExplorehotelsHero from "./Sections/ExplorehotelsHero";
import ExploreHotelsListing from "./Sections/ExploreHotelsListing";

export const metadata = {
  title: "Explore Hotels - Sarovar Hotels",
  description: "Explore Sarovar Hotels across destinations.",
};

export default function ExploreHotelsPage() {
  return (
    <>
      <ExplorehotelsHero />
      <Suspense fallback={null}>
        <ExploreHotelsListing />
      </Suspense>
    </>
  );
}
