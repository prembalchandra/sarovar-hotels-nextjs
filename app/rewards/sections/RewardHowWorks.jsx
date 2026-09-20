const rewardHowWorksData = [
  {
    className: "media-resource-card-brand",
    icon: "/assets/images/icon/exclusive-rates-iocn-img.png",
    alt: "Exclusive Rates",
    title: "Exclusive Rates",
    description: "Enjoy special rates at our hotels.",
  },
  {
    className: "media-resource-card-hotel",
    icon: "/assets/images/icon/earn-points-icon-img.png",
    alt: "Earn Points",
    title: "Earn Points",
    description: "Earn points on stays, dining and more.",
  },
  {
    className: "media-resource-card-executive",
    icon: "/assets/images/icon/room-upgrades-icon-img.png",
    alt: "Room Upgrades",
    title: "Room Upgrades",
    description: "Upgrades and early check-in available.",
  },
  {
    className: "media-resource-card-factsheet",
    icon: "/assets/images/icon/dining-benefits-iocn-img.png",
    alt: "Dining Benefits",
    title: "Dining Benefits",
    description: "Exclusive offers at select restaurants.",
  },
  {
    className: "media-resource-card-factsheet",
    icon: "/assets/images/icon/member-only-icon-img.png",
    alt: "Member Only",
    title: "Member Only",
    description: "Deals, experiences and promotions.",
  },
];

export default function RewardHowWorks() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            MEMBER BENEFITS
          </span>

          <h2 className="destinations-title media-resources-title">
            More Benefits. More Value.
          </h2>

          <p className="media-resources-description">
            Enjoy more from every stay with exclusive privileges designed to
            make your Sarovar experience even more rewarding.
          </p>
        </div>

        <div className="choose-sarovar-grid">
          {rewardHowWorksData.map((item, index) => (
            <article
              className={`media-resource-card ${item.className}`}
              key={`${item.className}-${index}`}
            >
              <div className="media-resource-icons">
                <img src={item.icon} alt={item.alt} />
              </div>

              <div className="media-resource-content">
                <h3 className="media-resource-name discover-wraper-card__name">
                  {item.title}
                </h3>

                <p className="media-resource-description">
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