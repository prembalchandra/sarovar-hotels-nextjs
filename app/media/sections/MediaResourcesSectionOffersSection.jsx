const mediaResources = [
  {
    className: "media-resource-card-brand",
    iconClass: "media-resource-icon-brand",
    icon: "/assets/images/icon/brand-icon.png",
    iconAlt: "Brand Kit",
    title: "Brand Kit",
    description: "Logos, brand guidelines and identity assets.",
  },
  {
    className: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
    icon: "/assets/images/icon/hotels-icon.png",
    iconAlt: "Hotel Images",
    title: "Hotel Images",
    description: "High-resolution hotel and destination photography.",
  },
  {
    className: "media-resource-card-executive",
    iconClass: "media-resource-icon-executive",
    icon: "/assets/images/icon/exceptional-iocn.png",
    iconAlt: "Executive Profiles",
    title: "Executive Profiles",
    description: "Leadership biographies and official portraits.",
  },
  {
    className: "media-resource-card-factsheet",
    iconClass: "media-resource-icon-factsheet",
    icon: "/assets/images/icon/fact-sheet-icon.png",
    iconAlt: "Fact Sheets",
    title: "Fact Sheets",
    description:
      "Corporate overview, hotel portfolio and key statistics.",
  },
];

export default function MediaResourcesSectionOffersSection() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            MEDIA RESOURCES
          </span>

          <h2 className="destinations-title media-resources-title">
            Everything You Need in One Place
          </h2>
        </div>

        <div className="media-resources-grid">
          {mediaResources.map((resource) => (
            <article
              key={resource.title}
              className={`media-resource-card ${resource.className}`}
            >
              <div
                className={`media-resource-icon ${resource.iconClass}`}
              >
                <img
                  src={resource.icon}
                  alt={resource.iconAlt}
                />
              </div>

              <div className="media-resource-content">
                <h3 className="media-resource-name discover-wraper-card__name">
                  {resource.title}
                </h3>

                <p className="media-resource-description discover-wraper-card__desc">
                  {resource.description}
                </p>
              </div>

              <div className="hotel-actions sarovar-hotels-booking-btn">
                <a
                  href="/media-download-center"
                  className="sarovar-hotels-btn common-btn-area"
                >
                  Download
                  <span className="arrow-btn">
                    <i className="fa fa-arrow-up"></i>
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}