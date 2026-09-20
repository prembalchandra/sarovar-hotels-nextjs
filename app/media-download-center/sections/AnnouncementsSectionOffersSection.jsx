const brands = [
  {
    name: "Sarovar Premiere",
    logo: "/assets/images/logo/sarovar-logo3.png",
    logoAlt: "Sarovar Premiere logo",
    image: "/assets/images/media-download-center1.jpg",
    imageAlt: "Sarovar Premiere property",
    description:
      "Offers upscale 5-star properties that resonate with a cosmopolitan vibe.",
  },
  {
    name: "Sarovar Portico",
    logo: "/assets/images/logo/sarovar-logo3.png",
    logoAlt: "Sarovar Portico logo",
    image: "/assets/images/media-download-center2.png",
    imageAlt: "Sarovar Portico property",
    description:
      "Offers full-service 3- and 4-star hotels with convenient access to commercial and tourist centers.",
  },
  {
    name: "Hometel",
    logo: "/assets/images/logo/sarovar-hot-logo.png",
    logoAlt: "Hometel logo",
    image: "/assets/images/media-download-center3.png",
    imageAlt: "Hometel property",
    description:
      "A vibrant value brand that redefines the concept of an economy hotel.",
  },
  {
    name: "Royal Tulip",
    logo: "/assets/images/logo/royal-tulip-logo.png",
    logoAlt: "Royal Tulip logo",
    image: "/assets/images/media-download-center4.png",
    imageAlt: "Royal Tulip property",
    description:
      "Luxury stays, fine dining, and exceptional service define the Royal Tulip experience.",
  },
  {
    name: "Golden Tulip",
    logo: "/assets/images/logo/golden-tulip-logo.png",
    logoAlt: "Golden Tulip logo",
    image: "/assets/images/media-download-center5.jpg",
    imageAlt: "Golden Tulip property",
    description:
      "Transforms your trip into a wonderland full of luxury and special touches.",
  },
  {
    name: "Tulip Inn",
    logo: "/assets/images/logo/tulip-inn-hotel-logo.png",
    logoAlt: "Tulip Inn logo",
    image: "/assets/images/media-download-center6.png",
    imageAlt: "Tulip Inn property",
    description:
      "Provides comfortable accommodations, modern amenities, and warm hospitality for a delightful stay.",
  },
];

export default function AnnouncementsSectionOffersSection() {
  return (
    <section className="announcements-section offers-section">
      <div className="srcn-container">

        <div className="destinations-head">
          <span className="destinations-kicker">
            Discover Sarovar Hotels
          </span>

          <h2 className="destinations-title">
            India's Trusted Hospitality Brand
          </h2>
        </div>

        <div className="discover-wraper-grid">
          {brands.map((brand) => (
            <article
              className="discover-wraper-card"
              key={brand.name}
            >
              <div className="discover-wraper-box">
                <div className="discover-wraper-card__logo">
                  <img
                    src={brand.logo}
                    alt={brand.logoAlt}
                  />
                </div>

                <div className="discover-wraper-card__img">
                  <img
                    src={brand.image}
                    alt={brand.imageAlt}
                  />
                </div>

                <div className="discover-wraper-card__body">
                  <h3 className="discover-wraper-card__name">
                    {brand.name}
                  </h3>

                  <p className="discover-wraper-card__desc">
                    {brand.description}
                  </p>

                  {/* Buttons */}
                  <div className="blog-actions-row">
                    <a
                      href="/media-download-center"
                      className="common-btn-area"
                    >
                      Fact Sheet – EMEA
                    </a>

                    <a
                      href="/media-download-center"
                      className="common-btn-area common-btn-light"
                    >
                      Fact Sheet – APAC
                    </a>
                  </div>
                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}