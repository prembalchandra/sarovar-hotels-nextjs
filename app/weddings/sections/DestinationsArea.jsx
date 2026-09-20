
import Link from "next/link";
import Image from "next/image";

const destinations = [
  {
    title: "Hotels in Hills",
    text: "Discover beautiful hill hotels with stunning views and relaxing stays.",
    image: "/assets/images/hotels-in-hills.png",
    href: "/about",
    size: "small",
  },
  {
    title: "Hotels in Beaches",
    text: "Discover beautiful beachside hotels with stunning views and relaxing stays.",
    image: "/assets/images/hotels-in-beaches.png",
    href: "/hotels",
    size: "small",
  },
  {
    title: "Hotels in Pilgrimages",
    text: "Discover beautiful pilgrimage hotels with peaceful surroundings and comfortable stays.",
    image: "/assets/images/hotels-in-pilgrimages.png",
    href: "/hotels",
    size: "small",
  },
  {
    title: "Weekend Getaway Hotels",
    text: "Discover beautiful hotels perfect for relaxing weekend getaways.",
    image: "/assets/images/weekend-getaway-hotels.png",
    href: "/about",
    size: "large",
  },
  {
    title: "Wedding Hotels",
    text: "Discover beautiful wedding venues designed for unforgettable celebrations.",
    image: "/assets/images/wedding-hotels.png",
    href: "/hotels",
    size: "large",
  },
];

export default function DestinationsArea() {
  return (
    <section className="destinations-area">
      <div className="srcn-container">
        <div className="destinations-head">
          <span className="destinations-kicker">
            Destinations
          </span>
          <h2 className="destinations-title">
            Explore Our Top Destinations
          </h2>
          <p className="destinations-text">
            149 Hotels in 87 Destinations Across India, Nepal and Africa
          </p>
        </div>
        <div className="destinations-grid">
          {destinations.map((destination, index) => (
            <article
              className={`destination-card ${
                destination.size === "large"
                  ? "destination-card-lg"
                  : "destination-card-sm"
              }`}
              key={destination.title}
            >
              <Link
                href={destination.href}
                className="destination-card-link"
              >
                <div className="destination-card-image">
                  <img
                    src={destination.image}
                    alt={destination.title}
                  />
                </div>
                <div className="destination-card-overlay" />
                <div className="destination-card-content">
                  <h3 className="destination-card-title">
                    {destination.title}
                  </h3>
                  <p className="destination-card-text">
                    {destination.text}
                  </p>
                  <span className="destination-card-arrow">
                    →
                  </span>

                </div>

              </Link>
            </article>
          ))}

        </div>

        <div className="destination-card-brn-inner">
          <Link
            href="/hotels"
            className="sarovar-hotels-btn common-btn-area"
          >
            <span className="btn-text">
              Speak to a Wedding Expert
            </span>

            <span className="btn-arrow">
              →
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}