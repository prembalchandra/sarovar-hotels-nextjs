const familyExperiences = [
  {
    id: 1,
    title: "Exclusive Hotel Rates",
    description: "Save more every time you book directly.",
    icon: "/assets/images/icon/exclusive-hotel-iocn-img.png",
    alt: "Exclusive Hotel Rates",
  },
  {
    id: 2,
    title: "Free Room Upgrades",
    description: "Upgrade your stay whenever available.",
    icon: "/assets/images/icon/free-room-upgrade-icon-img.png",
    alt: "Free Room Upgrades",
  },
  {
    id: 3,
    title: "Flexible check-in & check-out",
    description: "Enjoy greater flexibility during your travels.",
    icon: "/assets/images/icon/flexible-check-in-icon-img.png",
    alt: "Flexible check-in & check-out",
  },
  {
    id: 4,
    title: "Dining Rewards",
    description: "Exclusive dining offers and special menus.",
    icon: "/assets/images/icon/dining-rewards-icon-img.png",
    alt: "Dining Rewards",
  },
  {
    id: 5,
    title: "Seasonal Promotions",
    description: "Access members-only campaigns and bonus point offers.",
    icon: "/assets/images/icon/seasonal-promotions-icon-img.png",
    alt: "Seasonal Promotions",
  },
  {
    id: 6,
    title: "Personalised Experiences",
    description:
      "Make every celebration truly unforgettable together.",
    icon: "/assets/images/icon/personalised-experiences-icon-img.png",
    alt: "Personalised Experiences",
  },
];

export default function FamilyExperiences() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">

        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            MEMBER-ONLY PRIVILEGES
          </span>

          <h2 className="destinations-title media-resources-title">
            Designed Around You
          </h2>
        </div>

        <div className="family-holidays-grid">
          {familyExperiences.map((item) => (
            <article
              key={item.id}
              className="media-resource-card"
            >
              <div className="media-resource-icons  ">
                <img
                  src={item.icon}
                  alt={item.alt}
                />
              </div>

              <div className="media-resource-content">
                <h3 className="media-resource-name discover-wraper-card__name">
                  {item.title}
                </h3>

                <p className="media-resource-description discover-wraper-card__desc ">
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