import Image from "next/image";

const rewardHowWorksData = [
  {
    cardClass: "media-resource-card-brand",
    iconClass: "media-resource-icon-brand",
    icon: "/assets/images/icon/search-destination-icon.png",
    iconAlt: "Search Your Destination",
    title: "Search Your Destination",
    description:
      "Discover your ideal stay across Sarovar Hotels and partner destinations.",
  },
  {
    cardClass: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
    icon: "/assets/images/icon/free-room-upgrade-icon-img.png",
    iconAlt: "Choose Your Hotel & Room",
    title: "Choose Your Hotel & Room",
    description:
      "Choose your hotel, room and meal plan to suit your perfect stay.",
  },
  {
    cardClass: "media-resource-card-executive",
    iconClass: "media-resource-icon-executive",
    icon: "/assets/images/icon/redeem-points-icon.png",
    iconAlt: "Redeem Your Points",
    title: "Redeem Your Points",
    description:
      "Redeem your points during checkout to enjoy memorable stays.",
  },
  {
    cardClass: "media-resource-card-factsheet",
    iconClass: "media-resource-icon-factsheet",
    icon: "/assets/images/icon/flexible-check-in-icon-img.png",
    iconAlt: "Book & Enjoy",
    title: "Book & Enjoy",
    description:
      "Confirm your booking and enjoy exclusive member benefits.",
  },
];

export default function RewardsRedeemSarovaHotelSection() {
  return (
    <section className="media-resources-section offers-section reward-how-works rewards-redeem-sarovaHote" >
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            REDEEM YOUR REWARDS
          </span>

          <h2 className="destinations-title media-resources-title">
            Use Your Points for Memorable Stays
          </h2>

          <p className="reward-how-works-subtitle">
            Redeem your earned points for eligible stays and experiences
            across Sarovar Hotels & Resorts.
          </p>
        </div>

        <div className="media-resources-grid">
          {rewardHowWorksData.map((item) => (
            <article
              key={item.title}
              className={`media-resource-card ${item.cardClass}`}
            >
              <div
                className={'media-resource-iconsss  media-resource-icons '}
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