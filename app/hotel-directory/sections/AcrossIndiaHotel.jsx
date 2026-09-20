import Image from "next/image";

const sustainabilityPillars = [
  {
    cardClass: "media-resource-card-brand",
    iconClass: "media-resource-icon-brand",
    icon: "/assets/images/icon/natural-ingredients-iocn.png",
    iconAlt: "Environmental Responsibility",
    title: "Environmental Responsibility",
    description:
      "Reducing energy consumption, conserving water and natural resources.",
  },
  {
    cardClass: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
    icon: "/assets/images/icon/clip-path-group-icon.png",
    iconAlt: "Community Engagement",
    title: "Community Engagement",
    description:
      "Supporting communities through education and employment.",
  },
  {
    cardClass: "media-resource-card-executive",
    iconClass: "media-resource-icon-executive",
    icon: "/assets/images/icon/operations-icon.png",
    iconAlt: "Responsible Operations",
    title: "Responsible Operations",
    description:
      "Minimising waste, improving efficiency and embracing sustainable practices.",
  },
  {
    cardClass: "media-resource-card-factsheet",
    iconClass: "media-resource-icon-factsheet",
    icon: "/assets/images/icon/people-icon.png",
    iconAlt: "People & Culture",
    title: "People & Culture",
    description:
      "Supporting employee growth, wellbeing and workplace inclusion.",
  },
];

export default function MediaResourcesSectionOffersSection() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            OUR SUSTAINABILITY PILLARS
          </span>

          <h2 className="destinations-title media-resources-title">
            Building a Responsible Future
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