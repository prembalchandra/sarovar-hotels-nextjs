import { notFound } from "next/navigation";
import { getHotelPreference, hotelPreferenceDetails } from "@/data/hotelPreferenceData";
import { cityHotelDetails, getCityHotel } from "@/data/cityHotelData";
import HotelDetailsHero from "./sections/HotelDetailsHero";
import HotelDetailsContent from "./sections/HotelDetailsContent";

export function generateStaticParams() {
  return [...hotelPreferenceDetails, ...cityHotelDetails].map((hotel) => ({
    slug: hotel.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const hotel = getHotelPreference(slug) || getCityHotel(slug);

  if (!hotel) {
    return {
      title: "Hotel Details",
      description: "Sarovar hotel details.",
    };
  }

  return {
    title: hotel.title,
    description: hotel.description,
  };
}

export default async function HotelDetailsPage({ params }) {
  const { slug } = await params;
  const hotel = getHotelPreference(slug) || getCityHotel(slug);

  if (!hotel) {
    notFound();
  }

  return (
    <>
      <HotelDetailsHero hotel={hotel} />
      <HotelDetailsContent hotel={hotel} />
    </>
  );
}
