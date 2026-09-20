import NewUpcomingHotelsHero from "./sections/NewUpcomingHotelsHero"
import NewHotelConuterStats from "./sections/NewHotelConuterStats"
import LatestHotels from "./sections/LatestHotels"
import UpcomingHotels from "./sections/UpcomingHotels"
import NewHotelExploreByRegion from "./sections/NewHotelExploreByRegion"
import HotelImageGallery from "./sections/HotelImageGallery"
import NewHotelsFAQ from "./sections/NewHotelsFAQ"





export const metadata = {
  title: "New & Upcoming Hotels - Sarovar Hotels",
  description: "Explore new and upcoming Sarovar Hotels.",
};

export default function NewUpcomingHotelsPage() {
  return (
   <>
   <NewUpcomingHotelsHero />
   <NewHotelConuterStats />
   <LatestHotels />
   <UpcomingHotels/>
   <NewHotelExploreByRegion/>
   <HotelImageGallery/>
   <NewHotelsFAQ/>
   </>
  );
}
