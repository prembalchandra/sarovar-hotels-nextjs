import WeddingSectionHero from "./sections/WeddingSectionHero";
import WeddingStatsAboutTabsSection from "./sections/WeddingStatsAboutTabsSection";
import MeetingsArea from "./sections/MeetingsArea";
import DestinationsArea from "./sections/DestinationsArea";
import WeddingArea from "./sections/WeddingArea";
import OffersSectiosWourWedding from "./sections/OffersSectiosWourWedding";
import WeddingBeneeitsArea from "./sections/WeddingBeneeitsArea";
import WeddingGallerySection from "./sections/WeddingGallerySection";
import WeddingsSection9 from "./sections/WeddingsSection9";

export const metadata = {
  title: "Weddings & Celebrations",
  description: "Plan your dream wedding with Sarovar Hotels & Resorts.",
};

export default function WeddingsPage() {
  return (
    <>
      <WeddingSectionHero />
      <WeddingStatsAboutTabsSection />
      <MeetingsArea />
      <DestinationsArea />
      <WeddingArea />
      <OffersSectiosWourWedding />
      <WeddingBeneeitsArea />
      <WeddingGallerySection />
      <WeddingsSection9 />
    </>
  );
}
