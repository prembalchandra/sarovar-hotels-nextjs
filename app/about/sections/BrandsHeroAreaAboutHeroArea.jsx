import CommonHero from "@/components/Common/CommonHero";

export default function BrandsHeroAreaAboutHeroArea() {
  return (
    <CommonHero
      alt="About Us"
      eyebrow="About Us"
      image="/assets/images/about-banner-img.png"
      title={"Hospitality\nInspired by People."}
      description="For over three decades, Sarovar Hotels has delivered heartfelt hospitality through exceptional stays across India, Nepal and Africa."
      primaryAction={{ href: "/explore-hotels", label: "EXPLORE HOTELS" }}
    />
  );
}
