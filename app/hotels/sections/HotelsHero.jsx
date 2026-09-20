import CommonHero from "@/components/Common/CommonHero";

export default function HotelsHero({ city }) {
  const title = city ? `Best Hotels in ${city.name}` : "Stay Inspired. Stay Sarovar.";
  const description = city
    ? `Explore ${city.count} Sarovar hotels in ${city.name} with comfortable rooms, thoughtful service and convenient stays.`
    : "Discover hotels and resorts designed for business, leisure, weddings and memorable journeys.";
  const image = city?.image || "/assets/images/sarovar-hotels-banner.png";

  return (
    <CommonHero
      alt={title}
      eyebrow={city ? city.name : "Hotels"}
      image={image}
      title={title}
      description={description}
    />
  );
}
