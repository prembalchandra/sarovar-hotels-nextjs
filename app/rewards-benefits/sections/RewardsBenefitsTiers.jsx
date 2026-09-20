"use client";

const tiersData = [
  {
    name: "CLASSIC",
    subtitle: "Perfect for every traveller",
    theme: "classic",
    icon: "/assets/images/icon/classic-membership-icon.png",
    alt: "Classic Membership",
    features: [
      "Free Membership",
      "Exclusive Member Rates",
      "Complimentary Wi-Fi",
      "Earn Reward Points",
      "Dining Offers",
      "Member Promotions",
    ],
  },
  {
    name: "GOLD",
    subtitle: "More stays. More privileges.",
    theme: "gold",
    icon: "/assets/images/icon/gold-membership-icon.png",
    alt: "Gold Membership",
    features: [
      "Everything in Classic",
      "Priority Check-in",
      "Early Check-in*",
      "Late Check-out*",
      "Room Upgrade*",
      "Bonus Reward Points",
      "Exclusive Seasonal Offers",
    ],
  },
  {
    name: "PLATINUM",
    subtitle: "The ultimate Sarovar experience.",
    theme: "platinum",
    icon: "/assets/images/icon/platinum-membership-icon.png",
    alt: "Platinum Membership",
    features: [
      "Everything in Gold",
      "Complimentary Breakfast*",
      "Premium Room Upgrades*",
      "Welcome Amenity",
      "Dedicated Member Support",
      "Highest Reward Point Earnings",
      "Exclusive Invitations & Experiences",
    ],
  },
];

export default function RewardsBenefitsTiers() {
  return (
    <section className="rewards-tiers-section">
      <div className="srcn-container">

        <div className="rewards-tiers-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            MEMBER-ONLY PRIVILEGES
          </span>
          <h2 className="rewards-tiers-title destinations-title media-resources-title">
            Choose Your Membership
          </h2>
        </div>

        <div className="rewards-tiers-grid">
          {tiersData.map((tier) => (
            <div
              key={tier.name}
              className={`rewards-tier-card theme-${tier.theme}`}
            >
              <div className="rewards-tier-icon-wrap media-resource-icons">
                <img
                  src={tier.icon}
                  alt={tier.alt}
                  className="rewards-tier-icon"
                />
              </div>

              <h3 className="rewards-tier-name discover-wraper-card__name">
                {tier.name}
              </h3>

              {/* Subtitle */}
              <p className="rewards-tier-subtitle  discover-wraper-card__desc">
                {tier.subtitle}
              </p>

              {/* Features */}
              <ul className="rewards-tier-features">
                {tier.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="rewards-tier-feature-item"
                  >
                    <span className="rewards-tier-check">
                      ✓
                    </span>

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}