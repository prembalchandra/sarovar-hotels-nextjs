import CommonHero from "@/components/Common/CommonHero";

export default function ExploreInternationalHero() {
  return (
    <CommonHero
      eyebrow="International"
      title={["Discover International Destinations"]}
      description="  Explore Sarovar Hotels across some of the world's most exciting
    destinations, offering comfortable stays, warm hospitality and memorable experiences wherever your journey takes you.."
      image="/assets/images/destinations-banner.png"
      alt="Explore International"
      actions={[
        { href: "/india", label: "Explore India" },
      ]}
    />
  );
}
