import Image from "next/image";
import Link from "next/link";

const weddingOffers = [
  {
    title: "Write Your Own Story",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    radius: "card-img-radius1",
  },
  {
    title: "Why Book Direct?",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Why Book Direct?",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "MICE Offers",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Sarovar Hotels x FLY91",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop",
    radius: "card-img-radius",
  },
];

export default function OffersSectiosWourWedding() {
  return (
    <section className="offers-sectios wour-Wedding">
      <div className="srcn-container">
        <div className="section-heading">

          <span className="destinations-kicker">
            Begin Your Story in Our Scenic Locations
          </span>

          <h2 className="destinations-title">
            Explore Our Wedding
            <br />
            Destinations Across India, Nepal, and Africa
          </h2>

          <p>
            Celebrate your love in royal Rajasthan, serene Jim Corbett,
            or by the beach with Sarovar Hotels.
          </p>

        </div>
        <div className="offers-wrapper">
          {weddingOffers.map((offer, index) => (
            <article
              className={`offer-card ${offer.radius || ""}`}
              key={`${offer.title}-${index}`}
            >
              <div className="offer-card-image">
                <Image
                  src={offer.image}
                  alt={offer.title}
                  fill
                  sizes="(max-width: 767px) 100vw, 20vw"
                  unoptimized
                />
              </div>
              <div
                className={`overlay card-img-box ${
                  offer.radius || ""
                }`}
              />
              <div className="vertical-title">
                {offer.title}
              </div>
              <div className="card-content-area">
                <div className="card-content">
                  <h3>{offer.title}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="wedding-card-brn-inner destination-card-brn-inner">
          <Link
            href="/weddings"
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