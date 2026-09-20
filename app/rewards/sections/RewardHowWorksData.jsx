const rewardHowWorksData = [
  {
    id: 1,
    icon: "/assets/images/icon/bed-icon-img.png",
    step: "01 Stay",
    description:
      "Stay at any Sarovar Hotel and enjoy your experience.",
  },
  {
    id: 2,
    icon: "/assets/images/icon/earn-icon-img.png",
    step: "02 Earn",
    description:
      "Earn points every time you stay, dine and engage.",
  },
  {
    id: 3,
    icon: "/assets/images/icon/redeem-icon-img.png",
    step: "03 Redeem",
    description:
      "Redeem your points for stays, dining, upgrades and more.",
  },
];

export default function RewardHowWorksData() {
  return (
    <section className="reward-how-works-section">
      <div className="srcn-container">
        <div className="reward-how-works-heading">
          <span className="reward-how-works-kicker destinations-kicker media-resources-eyebrow">
            HOW SAROVAR REWARDS WORKS
          </span>

           <h2 className="destinations-title media-resources-title">Three Simple Steps to More Rewards</h2>
        </div>
        <div className="reward-how-works-grid">
          {rewardHowWorksData.map((item) => (
            <div className="reward-how-works-card" key={item.id}>
              <div className="reward-how-works-icon">
                <img
                  src={item.icon}
                  alt={item.step}
                />
              </div>
              <div className="media-resource-content">
                <h3 className="media-resource-name discover-wraper-card__name">
                 {item.step}
                </h3>

                <p className="media-resource-description">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}