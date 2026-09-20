import Image from "next/image";
import Link from "next/link";

const destinations = [
  {
    image: "/assets/images/indai-card-img.jpg",
    alt: "Stay Across Incredible India",
    title: "Stay Across Incredible India",
    description:
      "From bustling metro cities and royal heritage destinations to tranquil beaches, hill stations, and spiritual retreats, discover Sarovar Hotels across India's most loved destinations.",
    buttonText: "Explore India",
    href: "/destinations/india",
  },
  {
    image: "/assets/images/international-destinations-card-img.jpg",
    alt: "Discover International Destinations",
    title: "Discover International Destinations",
    description:
      "Experience Sarovar's signature hospitality beyond India with hotels in carefully selected international destinations, offering comfort, local experiences, and trusted service.",
    buttonText: "View Hotel",
    href: "/destinations/international",
  },
];

export default function DestinationsListing() {
  return (
    <section className="find-destination-section">
      <div className="srcn-container">
        <div className="dest-head">
          <span className="dest-eyebrow destinations-kicker">
            Your Journey Begins Here
          </span>

          <h2 className="dest-title destinations-title">
            Find Your Next Destination
          </h2>
        </div>
        <div className="hotel-grid">
          {destinations.map((destination, index) => (
            <article className="hotel-card" key={index}>

              <div className="hotel-card-img">
                <Image
                  src={destination.image}
                  alt={destination.alt}
                  width={800}
                  height={550}
                  className="destination-image"
                />
              </div>
              <div className="hotel-card-body">
                <div className="hotel-card-icon">
                  <Image
                    src="/assets/images/icon/hotels-icon.png"
                    alt="Hotels"
                    width={45}
                    height={45}
                  />
                </div>

                <h3 className="hotel-name">
                  {destination.title}
                </h3>

                <p className="hotel-sub">
                  {destination.description}
                </p>
                <div className="hotel-actions sarovar-hotels-booking-btn">
                  <Link
                    href={destination.href}
                    className="sarovar-hotels-btn common-btn-area"
                  >
                    {destination.buttonText}

                    <span className="arrow-btn">
                      <i className="fa fa-arrow-up"></i>
                    </span>
                  </Link>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
