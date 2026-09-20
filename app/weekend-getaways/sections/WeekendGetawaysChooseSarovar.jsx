const chooseSarovarData = [
  {
    className: "media-resource-card-brand",
    icon: "/assets/images/icon/natural-ingredients-iocn.png",
    alt: "Natural ingredients",
    title: "Handpicked Destinations",
  },
  {
    className: "media-resource-card-hotel",
    icon: "/assets/images/icon/clip-path-group-icon.png",
    alt: "Comfortable stays",
    title: (
      <>
        Comfortable
        <br />
        Stays
      </>
    ),
  },
  {
    className: "media-resource-card-executive",
    icon: "/assets/images/icon/operations-icon.png",
    alt: "Great food and experiences",
    title: "Great Food & Experiences",
  },
  {
    className: "media-resource-card-factsheet",
    icon: "/assets/images/icon/people-icon.png",
    alt: "Convenient locations",
    title: "Convenient Locations",
  },
  {
    className: "media-resource-card-factsheet",
    icon: "/assets/images/icon/people-icon.png",
    alt: "Exciting activities nearby",
    title: "Exciting Activities Nearby",
  },
];

export default function WeekendGetawaysChooseSarovar() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">

        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            Why Choose Sarovar
          </span>

          <h2 className="destinations-title media-resources-title">
            For Your Weekend Escape?
          </h2>
        </div>

        <div className="choose-sarovar-grid">
          {chooseSarovarData.map((item, index) => (
            <article
              className={`media-resource-card ${item.className}`}
              key={`${item.className}-${index}`}
            >
              <div className="media-resource-icon">
                <img src={item.icon} alt={item.alt} />
              </div>

              <div className="media-resource-content">
                <h3 className="media-resource-name discover-wraper-card__name">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}