const familyExperiences = [
  {
    id: 1,
    title: "Beach Fun",
    description: "Sun, sand & sea for endless family joy.",
    icon: "/assets/images/icon/education-icon.png",
    alt: "Beach Fun",
  },
  {
    id: 2,
    title: "Mountain Escapes",
    description: "Cool air, scenic views & adventures together.",
    icon: "/assets/images/icon/health-icon.png",
    alt: "Mountain Escapes",
  },
  {
    id: 3,
    title: "Heritage Trails",
    description: "Explore forts, palaces & rich cultural stories.",
    icon: "/assets/images/icon/health-icon.png",
    alt: "Heritage Trails",
  },
  {
    id: 4,
    title: "Nature & Wildlife",
    description: "Get closer to nature & amazing wildlife.",
    icon: "/assets/images/icon/environmental-icon.png",
    alt: "Nature & Wildlife",
  },
  {
    id: 5,
    title: "Kids Activities",
    description: "Fun-filled activities to keep every child happy.",
    icon: "/assets/images/icon/development-icon.png",
    alt: "Kids Activities",
  },
  {
    id: 6,
    title: "Family Dining",
    description: "Delicious meals everyone will love.",
    icon: "/assets/images/icon/heritage-icon.png",
    alt: "Family Dining",
    executive: true,
  },
];

export default function FamilyExperiences() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            Family Fun Awaits
          </span>
          <h2 className="destinations-title media-resources-title">
            Experiences for Every Family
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