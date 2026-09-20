import InstitutionalhospitalityHeroSection from "./sections/InstitutionalhospitalityHeroSection";
import InstitutionalhospitalityIntroSection from "./sections/InstitutionalhospitalityIntroSection";
import InstitutionalhospitalitySectorsSlider from "./sections/InstitutionalhospitalitySectorsSlider";
import InstitutionalhospitalityServices from "./sections/InstitutionalhospitalityServices";
import InstitutionalhospitalityWhyAndIndustries from "./sections/InstitutionalhospitalityWhyAndIndustries";
import InstitutionalhospitalityEfficient from "./sections/InstitutionalhospitalityEfficient";
import InstitutionalhospitalityFaqSection from "./sections/InstitutionalhospitalityFaqSection";

export const metadata = {
  title: "Institutional Hospitality | Sarovar Hotels",
  description:
    "Discover Sarovar Hotels' institutional hospitality solutions designed to deliver efficient, comfortable and reliable hospitality experiences.",
};

export default function InstitutionalHospitalityPage() {
  return (
    <>
      <InstitutionalhospitalityHeroSection />
      <InstitutionalhospitalityIntroSection />
      <InstitutionalhospitalitySectorsSlider />
      <InstitutionalhospitalityServices />
      <InstitutionalhospitalityWhyAndIndustries />
      <InstitutionalhospitalityEfficient />
      <InstitutionalhospitalityFaqSection />
    </>
  );
}