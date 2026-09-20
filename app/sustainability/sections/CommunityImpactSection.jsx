export default function CommunityImpactSection() {
  const cards = [
    {
      icon: "/assets/images/icon/local-employment-icon-img.png",
      alt: "Local Employment",
      title: "Local Employment",
      description:
        "Creating employment opportunities that empower local communities and families.",
    },
    {
      icon: "/assets/images/icon/skill-development-icon-img.png",
      alt: "Skill Development",
      title: "Skill Development",
      description:
        "Empowering people through hospitality training, learning and career growth.",
    },
    {
      icon: "/assets/images/icon/community-partnerships-icon-img.png",
      alt: "Community Partnerships",
      title: "Community Partnerships",
      description:
        "Working with NGOs and local organisations to create lasting impact.",
    },
  ];

  return (
    <section className="community-impact-section">
      <div className="srcn-container">
        <div className="community-impact-container">
          <div
            className="community-impact-banner"
            style={{
              backgroundImage:
                "url('/assets/images/sustainability-banner3.png')",
            }}
          >
            <div className="community-impact-overlay"></div>

            <div className="community-impact-content">
              <span className="community-impact-label destinations-kicker">
                COMMUNITY IMPACT
              </span>

              <h2 className="destinations-title">
                Supporting Communities Beyond Our Hotels
              </h2>

              <p className="destinations-text">
                We believe hospitality extends beyond our properties. Through
                community partnerships, education programmes and local
                employment initiatives, we contribute to the wellbeing of the
                communities we serve.
              </p>
            </div>
          </div>

          <div className="community-impact-cards">
            {cards.map((card) => (
              <div className="community-impact-card" key={card.title}>
                <div className="community-impact-icon">
                  <img src={card.icon} alt={card.alt} />
                </div>

                <div className="community-impact-body">
                  <h3 className="hotel-name">{card.title}</h3>

                  <p className="hotel-sub">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}