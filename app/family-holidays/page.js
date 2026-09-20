import FamilyHolidaysHero from "./sections/FamilyHolidaysHero";
import FamilyHolidays from "./sections/FamilyHolidays";
import FamilyHolidaysSlider from "./sections/FamilyHolidaysSlider";
import FamilyExperiences from "./sections/familyExperiences";


export const metadata = {
  title: "Family Holidays - Sarovar Hotels",
  description: "Plan comfortable family holidays with Sarovar Hotels.",
};

export default function FamilyHolidaysPage() {
  return (
    <>
      <FamilyHolidaysHero />
      <FamilyHolidaysSlider />
      <FamilyExperiences />
      <FamilyHolidays />
    </>

  );
}
