import Link from "next/link";


const offers = [
  {
    title: "Write Your Own Story",
    heading: "Write Your Own Story",
    description:
      "Plan your dream wedding with unique venues, heartfelt service, and customised celebrations.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    className: "card-img-radius1",
  },
  {
    title: "Why Book Direct?",
    heading: "Why Book Direct?",
    description:
      "Enjoy exclusive benefits, personalised service, and great value when you book directly with us.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
    className: "",
  },
  {
    title: "MICE Offers",
    heading: "MICE Offers",
    description:
      "Discover flexible packages and exceptional venues designed for meetings, events, and corporate gatherings.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop",
    className: "",
  },
  {
    title: "Sarovar Hotels x FLY91",
    heading: "Sarovar Hotels x FLY91",
    description:
      "Experience convenient travel and memorable stays with exclusive Sarovar Hotels and FLY91 offers.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop",
    className: "card-img-radius",
  },
];

export default function OffersSection() {
  return (
    <section className="offers-section">
      <div className="srcn-container">
        <div className="section-heading">
          <span className="destinations-kicker">
            EXCLUSIVE DEALS
          </span>

          <h2 className="destinations-title">
            Special Offers &amp; Packages
          </h2>
        </div>
        <div className="offers-wrapper">
          {offers.map((offer, index) => (
            <div
              className={`offer-card ${offer.className}`}
              key={index}
              style={{
                backgroundImage: `url("${offer.image}")`,
              }}
            >
              <div
                className={`overlay card-img-box ${offer.className}`}
              ></div>
              <div className="vertical-title">
                {offer.title}
              </div>
              <div className="card-content-area">
                <div className="card-content">
                  <h3>{offer.heading}</h3>

                  <p>{offer.description}</p>
                </div>

                <div className="card-content-btn">
                  <Link
                    href="/our-offer"
                    className="explore-btn common-btn-area"
                  >
                    Explore More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}