const rewardHowWorksData = [
  {
    id: 1,
    icon: "/assets/images/icon/join-icon-img.png",
    step: "Join",
    description: "Become a Sarovar Rewards member for free.",
  },
  {
    id: 2,
    icon: "/assets/images/icon/stay-spend-icon-img.png",
    step: "Stay & Spend",
    description:
      "Book directly and enjoy stays, dining and experiences.",
  },
  {
    id: 3,
    icon: "/assets/images/icon/earn-points-icon-img.png",
    step: "Earn Points",
    description:
      "Collect reward points automatically on eligible purchases.",
  },
];

export default function RewardHowWorksData() {
  return (
    <section className="reward-how-works-section">
      <div className="srcn-container">

        <div className="reward-how-works-heading">
          <span className="reward-how-works-kicker destinations-kicker media-resources-eyebrow">
            HOW TO EARN
          </span>

          <h2 className="destinations-title media-resources-title">
            Three Simple Steps
          </h2>
        </div>

        <div className="reward-how-works-grid">
          {rewardHowWorksData.map((item) => (
            <div
              className="reward-how-works-card"
              key={item.id}
            >
              <div className="reward-how-works-icon media-resource-icons">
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