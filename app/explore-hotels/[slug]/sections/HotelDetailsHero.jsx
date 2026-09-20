import CommonHero from "@/components/Common/CommonHero";

export default function HotelDetailsHero({ hotel }) {
  return (
    <CommonHero
      eyebrow={hotel.type}
      title={hotel.title}
      description={hotel.description}
      image={hotel.image}
      alt={hotel.title}
    />
  );
}
