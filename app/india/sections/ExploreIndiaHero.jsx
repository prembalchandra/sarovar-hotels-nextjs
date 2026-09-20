import CommonHero from "@/components/Common/CommonHero";

export default function ExploreIndiaHero() {
  return (
    <CommonHero
      eyebrow="Destinations"
      title={["Explore Our Destinations"]}
      description="Discover exceptional stays across business, leisure and spiritual destinations with Sarovar Hotels."
      image="/assets/images/destinations-banner.png"
      alt="Explore India"
      actions={[
        { href: "/india", label: "Explore India" },
        { href: "/explore-international", label: "Explore International", variant: "secondary" },
      ]}
    />
  );
}
