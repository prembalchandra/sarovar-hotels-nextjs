const destinations = [
  {
    title: "Hotels in Hills",
    image: "/assets/images/hotels-in-hills.png",
    link: "/destinations",
    size: "destination-card-sm",
  },
  {
    title: "Hotels in Beaches",
    image: "/assets/images/hotels-in-beaches.png",
    link: "/destinations",
    size: "destination-card-sm",
  },
  {
    title: "Hotels in Pilgrimages",
    image: "/assets/images/hotels-in-pilgrimages.png",
    link: "/destinations",
    size: "destination-card-sm",
  },
  {
    title: "Weekend Getaway Hotels",
    image: "/assets/images/weekend-getaway-hotels.png",
    link: "/destinations",
    size: "destination-card-lg",
  },
  {
    title: "Wedding Hotels",
    image: "/assets/images/wedding-hotels.png",
    link: "/weddings",
    size: "destination-card-lg",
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
              className={`destination-card ${destination.size}`}
              key={index}
            >
              <a
                href={destination.link}
                className="destination-card-link"
              >
                <div className="destination-card-image">
                  <img
                    src={destination.image}
                    alt={destination.title}
                  />
                </div>

                <div className="destination-card-overlay"></div>
                <div className="destination-card-content">
                  <h3 className="destination-card-title">
                    {destination.title}
                  </h3>
                </div>
              </a>
            </article>
          ))}
        </div>

        <div className="destination-card-brn-inner">
          <a
            href="/destinations"
            className="sarovar-hotels-btn common-btn-area"
          >
            <span className="btn-text">
              Explore More
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}