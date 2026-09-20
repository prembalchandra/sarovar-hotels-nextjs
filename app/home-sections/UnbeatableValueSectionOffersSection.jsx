const valueCards = [
  {
    icon: "/assets/images/icon/beach-chair-icon.png",
    alt: "Choose Your Perfect Venue",
    title: (
      <>
        Choose Your <br />
        Perfect Venue
      </>
    ),
    text: "Explore exceptional indoor and outdoor wedding spaces suited for intimate ceremonies or grand celebrations.",
  },
  {
    icon: "/assets/images/icon/customize-icon.png",
    alt: "Customize Every Detail",
    title: (
      <>
        Customize
        <br />
        Every Detail
      </>
    ),
    text: "Explore exceptional indoor and outdoor wedding spaces suited for intimate ceremonies or grand celebrations.",
  },
  {
    icon: "/assets/images/icon/celebrate-icon.png",
    alt: "Celebrate Effortlessly",
    title: (
      <>
        Celebrate
        <br />
        Effortlessly
      </>
    ),
    text: "Explore exceptional indoor and outdoor wedding spaces suited for intimate ceremonies or grand celebrations.",
  },
  {
    icon: "/assets/images/icon/exceptional-iocn.png",
    alt: "Exceptional Hospitality",
    title: (
      <>
        Exceptional
        <br />
        Hospitality
      </>
    ),
    text: "Explore exceptional indoor and outdoor wedding spaces suited for intimate ceremonies or grand celebrations.",
  },
];

export default function UnbeatableValueSectionOffersSection() {
  return (
    <section className="unbeatable-value-section offers-section">
      <div className="srcn-container">
        <div className="unbeatable-value-header">
          <span className="destinations-kicker">BEST RATE. ALWAYS ONLINE.</span>
          <h2 className="destinations-title">Unbeatable Online Value</h2>
        </div>

        <div className="unbeatable-value-cards">
          {valueCards.map((card) => (
            <div className="unbeatable-value-col" key={card.alt}>
              <div className="unbeatable-value-card">
                <div className="unbeatable-value-icon">
                  <img src={card.icon} alt={card.alt} />
                </div>
                <div className="unbeatable-value-content">
                  <h3 className="unbeatable-value-heading">{card.title}</h3>
                  <p className="unbeatable-value-title">{card.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
