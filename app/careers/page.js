import CareersHero from "./sections/CareersHero";
import CareersIntro from "./sections/CareersIntro";

export const metadata = {
  title: "Careers",
  description: "Careers at Sarovar Hotels.",
};

export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <CareersIntro />
    </>
  );
}
