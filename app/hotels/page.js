import { Suspense } from "react";
import { getCityBySlug } from "@/data/cityHotelData";
import HotelsHero from "./sections/HotelsHero";
import HotelsListing from "./sections/HotelsListing";

export const metadata = {
  title: "Hotels",
  description: "Explore Sarovar Hotels and resorts.",
};

export default async function HotelsPage({ searchParams }) {
  const params = await searchParams;
  const selectedCity = params?.city ? getCityBySlug(params.city) : null;

  return (
    <>
      <HotelsHero city={selectedCity} />
      <Suspense fallback={null}>
        <HotelsListing />
      </Suspense>
    </>
  );
}
