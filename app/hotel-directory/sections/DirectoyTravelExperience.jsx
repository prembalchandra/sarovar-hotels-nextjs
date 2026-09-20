const familyExperiences = [
  {
    id: 1,
    title: "Business Hotels",
    description: "Designed for productive business travel.",
    icon: "/assets/images/icon/education-icon.png",
    alt: "Business Hotels",
  },
  {
    id: 2,
    title: "Leisure Hotels",
    description: "Relax, unwind and explore.",
    icon: "/assets/images/icon/health-icon.png",
    alt: "Leisure Hotels",
  },
  {
    id: 3,
    title: "Pilgrimage Hotels",
    description: "Stay close to India's sacred destinations.",
    icon: "/assets/images/icon/health-icon.png",
    alt: "Pilgrimage Hotels",
  },
  {
    id: 4,
    title: "Wedding Hotels",
    description: "Celebrate unforgettable moments.",
    icon: "/assets/images/icon/environmental-icon.png",
    alt: "Wedding Hotels",
  },
  {
    id: 5,
    title: "Dining Destinations",
    description: "Discover signature restaurants.",
    icon: "/assets/images/icon/development-icon.png",
    alt: "Dining Destinations",
  },
  {
    id: 6,
    title: "Meetings & Events",
    description: "Professional venues for every occasion.",
    icon: "/assets/images/icon/heritage-icon.png",
    alt: "Meetings & Events",
    executive: true,
  },
];

export default function DirectoyTravelExperience() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
           QUICK EXPLORE
          </span>
          <h2 className="destinations-title media-resources-title">
           Browse by Travel Experience
          </h2>
        </div>

        <div className="family-holidays-grid">
          {familyExperiences.map((item) => (
            <article
              key={item.id}
              className={`media-resource-card ${
                item.executive ? "media-resource-card-executive" : ""
              }`}
            >
              <div
                className={`media-resource-icon ${
                  item.executive
                    ? "media-resource-icon-executive"
                    : "media-resource-icon-hotel"
                }`}
              >
                <img src={item.icon} alt={item.alt} />
              </div>

              <div className="media-resource-content">
                <h3 className="media-resource-name discover-wraper-card__name">
                  {item.title}
                </h3>

                <p className="media-resource-description discover-wraper-card__desc">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}