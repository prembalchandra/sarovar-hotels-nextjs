import CommonHero from "@/components/Common/CommonHero";

export const metadata = {
  title: "Book Your Stay - Sarovar Hotels",
  description: "Book your stay at Sarovar Hotels.",
};

export default function BookYourStayPage() {
  return (
    <CommonHero
      alt="Book Your Stay"
      eyebrow="Book Your Stay"
      image="/assets/images/book-drect-banner.jpg"
      title={"Book Direct.\nStay Better."}
      description="Choose your destination, explore Sarovar hotels and book your next stay with ease."
      primaryAction={{ href: "/hotels", label: "View Hotels" }}
    />
  );
}
