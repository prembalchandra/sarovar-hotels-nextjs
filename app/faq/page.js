import FqaHero from "./sections/FqaHero";
import FqaContent from "./sections/FqaContent";

export const metadata = {
  title: "FAQ | Frequently Asked Questions",
  description: "Frequently asked questions for Sarovar Hotels & Resorts.",
};

export default function FaqPage() {
  return (
    <>
      <FqaHero />
      <FqaContent />
    </>
  );
}
