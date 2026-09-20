import Image from "next/image";

const sustainabilityPillars = [
  {
    cardClass: "media-resource-card-brand",
    iconClass: "media-resource-icon-brand",
    icon: "/assets/images/icon/natural-ingredients-iocn.png",
    iconAlt: "Nationwide Network",
    title: "Nationwide Network",
    description:
      "Hotels across key destinations.",
  },
  {
    cardClass: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
    icon: "/assets/images/icon/clip-path-group-icon.png",
    iconAlt: "Dedicated Support",
    title: "Dedicated Support",
    description:
      "Personalised partnership assistance.",
  },
  {
    cardClass: "media-resource-card-executive",
    iconClass: "media-resource-icon-executive",
    icon: "/assets/images/icon/operations-icon.png",
    iconAlt: "Commercial Benefits",
    title: "Commercial Benefits",
    description:
      "Exclusive rates and tailored solutions.",
  },
  {
    cardClass: "media-resource-card-factsheet",
    iconClass: "media-resource-icon-factsheet",
    icon: "/assets/images/icon/people-icon.png",
    iconAlt: "Trusted Brand",
    title: "Trusted Brand",
    description:
      "Proven hospitality with excellence.",
  },
];

export default function PartnerBusinessesChoose() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
          WHY PARTNER WITH US
          </span>

          <h2 className="destinations-title media-resources-title">
           Why Businesses Choose Sarovar Hotels
          </h2>
        </div>

        <div className="media-resources-grid">
          {sustainabilityPillars.map((pillar) => (
            <article
              key={pillar.title}
              className={`media-resource-card ${pillar.cardClass}`}
            >
              <div
                className={`media-resource-icon ${pillar.iconClass}`}
              >
                <Image
                  src={pillar.icon}
                  alt={pillar.iconAlt}
                  width={80}
                  height={80}
                />
              </div>

              <div className="media-resource-content">
                <h3 className="media-resource-name discover-wraper-card__name">
                  {pillar.title}
                </h3>

                <p className="media-resource-description discover-wraper-card__desc">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}