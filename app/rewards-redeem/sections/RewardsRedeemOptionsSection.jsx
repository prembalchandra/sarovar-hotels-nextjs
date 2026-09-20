"use client";

const redeemOptions = [
  {
    id: 1,
    title: "Airline Miles",
    description:
      "Redeem your Sarovar Rewards Points for airline miles and enjoy seamless journeys with our trusted airline partners.",
    image: "/assets/images/redeem-airline.png",
    variant: "card-top",
  },
  {
    id: 2,
    title: "Airport Lounge Access",
    description:
      "Relax before you fly with access to premium airport lounges using your Sarovar Rewards Points.",
    image: "/assets/images/redeem-airprot.png",
    variant: "card-top",
  },
  {
    id: 3,
    title: "Room Upgrades",
    description:
      "Enhance your stay by redeeming points for premium rooms and suites, subject to availability.",
    image: "/assets/images/redeem-room.png",
    variant: "card-top",
  },
  {
    id: 4,
    title: "Spa & Wellness",
    description:
      "Relax, rejuvenate and unwind with spa therapies and wellness experiences at selected Sarovar Hotels.",
    image: "/assets/images/redeem-spa.png",
    variant: "card-bottom",
  },
  {
    id: 5,
    title: "Exclusive Member Experiences",
    description:
      "Redeem your points for curated seasonal experiences, celebrations and member-only privileges.",
    image: "/assets/images/redeem-exclusive.png",
    variant: "card-bottom",
  },
];

export default function RewardsRedeemOptionsSection() {
  return (
    <section className="redeem-options-section">
      <div className="srcn-container">
      <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
          REDEEM BEYOND YOUR STAY
          </span>

          <h2 className="destinations-title media-resources-title">
           More Rewards. More Possibilities.
          </h2>

          <p className="reward-how-works-subtitle">
          Redeem your points for stays, dining and exclusive experiences.
          </p>
        </div>
        <div className="redeem-options-grid">
          {redeemOptions.map((item) => (
            <div
              key={item.id}
              className={`redeem-option-card ${item.variant}`}
            >
              <div className="redeem-option-media">
                <img
                  src={item.image}
                  alt={item.title}
                  className="redeem-option-img"
                />
              </div>

              <div className="redeem-option-body">
                <h3 className="redeem-option-title discover-wraper-card__name">{item.title}</h3>
                <p className="redeem-option-desc discover-wraper-card__desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

