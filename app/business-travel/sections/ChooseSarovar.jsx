const businessTravelFeatures = [
  {
    title: "Prime Locations",
    description: "Prime locations for business travellers.",
    image: "/assets/images/icon/natural-ingredients-iocn.png",
    alt: "Prime Locations",
    cardClass: "media-resource-card-brand",
    iconClass: "media-resource-icon-brand",
  },
  {
    title: "Meeting Rooms",
    description: "Modern spaces for productive meetings.",
    image: "/assets/images/icon/clip-path-group-icon.png",
    alt: "Meeting Rooms",
    cardClass: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
  },
  {
    title: "Flexible Check-in",
    description: "Convenient arrival and departure options.",
    image: "/assets/images/icon/operations-icon.png",
    alt: "Flexible Check-in",
    cardClass: "media-resource-card-executive",
    iconClass: "media-resource-icon-executive",
  },
  {
    title: "Corporate Rates",
    description: "Exclusive rates for corporate travellers.",
    image: "/assets/images/icon/people-icon.png",
    alt: "Corporate Rates",
    cardClass: "media-resource-card-factsheet",
    iconClass: "media-resource-icon-factsheet",
  },
  {
    title: "High-Speed Wi-Fi",
    description: "Reliable internet for work anytime.",
    image: "/assets/images/icon/people-icon.png",
    alt: "High-Speed Wi-Fi",
    cardClass: "media-resource-card-factsheet",
    iconClass: "media-resource-icon-factsheet",
  },
];

export default function ChooseSarovar() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            Why Business Travellers
          </span>

          <h2 className="destinations-title media-resources-title">
            Choose Sarovar
          </h2>
        </div>

        <div className="choose-sarovar-grid">
          {businessTravelFeatures.map((feature, index) => (
            <article
              className={`media-resource-card ${feature.cardClass}`}
              key={`${feature.title}-${index}`}
            >
              <div
                className={`media-resource-icon ${feature.iconClass}`}
              >
                <img
                  src={feature.image}
                  alt={feature.alt}
                />
              </div>

              <div className="media-resource-content">
                <h3 className="media-resource-name discover-wraper-card__name">
                  {feature.title}
                </h3>

                <p className="media-resource-description discover-wraper-card__desc">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}