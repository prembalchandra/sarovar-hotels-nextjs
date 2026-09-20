import HotelDirectorySectionHero from "./sections/HotelDirectorySectionHero";
import PopularDestinationsHotel from "./sections/PopularDestinationsHotel";
import AcrossIndiaHotel from "./sections/AcrossIndiaHotel";
import DirectoyTravelExperience from "./sections/DirectoyTravelExperience";
import HotelDirectoryExceptional from "./sections/HotelDirectoryExceptional";
import HotelDirectoryfaq from "./sections/HotelDirectoryfaq";

export const metadata = {
  title: "Hotel Directory | Sarovar Hotels & Resorts",
  description: "Browse our complete directory of hotels and resorts across top Indian & International destinations.",
};

export default function HotelDirectoryPage() {
  return (
    <>
      <HotelDirectorySectionHero />
      <PopularDestinationsHotel />
      <AcrossIndiaHotel />
      <DirectoyTravelExperience />
      <HotelDirectoryExceptional />
      <HotelDirectoryfaq />
    </>
  );
}
