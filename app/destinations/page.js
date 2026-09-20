
import DestinationsHero from "./sections/DestinationsHero";
import DestinationsListing from "./sections/DestinationsListing";
import Destinationsbuttom from "./sections/Destinationsbuttom";

export const metadata = {
  title: "Destinations",
  description: "Explore Sarovar Hotels destinations across India, Nepal and Africa.",
};

export default function DestinationsPage() {
  return (
    <>
      <DestinationsHero />
      <DestinationsListing />
      <Destinationsbuttom/>
    </>
  );
}
