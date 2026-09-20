import PrivacyHero from "./sections/PrivacyHero";
import PrivacyContent from "./sections/PrivacyContent";

export const metadata = {
  title: "Privacy",
  description: "Privacy policy for Sarovar Hotels.",
};

export default function PrivacyPage() {
  return (
    <>
      <PrivacyHero />
      <PrivacyContent />
    </>
  );
}
