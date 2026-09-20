"use client";

const travelTipsData = [
  {
    id: 1,
    icon: "/assets/images/icon/family-travel-icon-img.png",
    iconAlt: "Education",
    title: "Family Travel",
    description:
      "Tips for stress-free and joy-filled family vacations.",
    iconClass: "",
    cardClass: "",
  },
  {
    id: 2,
    icon: "/assets/images/icon/Business-travel-icon-img.png",
    iconAlt: "Health",
    title: "Business Travel",
    description:
      "Stay productive and comfortable on your business trips.",
    iconClass: "media-resource-icon-hotel",
    cardClass: "",
  },
  {
    id: 3,
    icon: "/assets/images/icon/adventure-travel-icon-img.png",
    iconAlt: "Health",
    title: "Adventure Travel",
    description:
      "Expert advice for thrilling and safe adventures.",
    iconClass: "media-resource-icon-executive",
    cardClass: "",
  },
  {
    id: 4,
    icon: "/assets/images/icon/wellness-travel-icon-img.png",
    iconAlt: "Nature & Wildlife",
    title: "Wellness Travel",
    description:
      "Rejuvenate your mind, body and soul on your travels.",
    iconClass: "",
    cardClass: "",
  },
  {
    id: 5,
    icon: "/assets/images/icon/clip-path-group-icon.png",
    iconAlt: "Kids Activities",
    title: "Cultural Travel",
    description:
      "Immerse in local cultures and authentic experiences.",
    iconClass: "media-resource-icon-hotel",
    cardClass: "",
  },
  {
    id: 6,
    icon: "/assets/images/icon/corporate-rates-icon-img.png",
    iconAlt: "Family Dining",
    title: "Budget Travel",
    description:
      "Travel more, spend less with smart budgeting tips.",
    iconClass: "media-resource-icon-executive",
    cardClass: "media-resource-card-executive",
  },
];

export default function TravelTipsAwaits() {
  return (
    <section
      className="media-resources-section offers-section travel-tips"
      id="travel-tips"
    >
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

          {travelTipsData.map((item) => (
            <article
              className={`media-resource-card ${item.cardClass}`}
              key={item.id}
            >
              <div
                className={`media-resource-icon ${item.iconClass}`}
              >
                <img
                  src={item.icon}
                  alt={item.iconAlt}
                />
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