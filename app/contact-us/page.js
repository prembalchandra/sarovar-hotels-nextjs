import ContactHero from "./sections/ContactHero";
import QuickContact from "./sections/QuickContact";
import ContactReachSection from "./sections/ContactReachSection";


import ReachOut from "./sections/ReachOut";
import DepartmentDirectory from "./sections/DepartmentDirectory";
import RegionalSalesOffices from "./sections/RegionalSalesOffices";
import ContactCTA from "./sections/ContactCTA";

export const metadata = {
  title: "Contact Us",
  description: "Contact Sarovar Hotels for reservations and support.",
};

export default function ContactUsPage() {
  return (
    <>
      <ContactHero />
      <QuickContact />
      <ContactReachSection/>
      <ReachOut />
      <DepartmentDirectory />
      <RegionalSalesOffices />
      <ContactCTA />
    </>
  );
}
