import PartnerHeroArea from "./sections/PartnerHeroArea";
import HotelSec from "./sections/HotelSec";
import PartnershipsAoutSection from "./sections/PartnershipsAoutSection";
import PartherWork from "./sections/PartherWork";

import PartnerBusinessesChoose from "./sections/PartnerBusinessesChoose";


import PartnerFaqArea from "./sections/PartnerFaqArea";


export const metadata = {
  title: "Document",
  description: "Document - Sarovar Hotels",
};

export default function PartnerPage() {
  return (
    <>
      <PartnerHeroArea />
      <HotelSec />
      <PartnershipsAoutSection />
      <PartherWork/>
      <PartnerBusinessesChoose/>
      <PartnerFaqArea />
    </>
  );
}
