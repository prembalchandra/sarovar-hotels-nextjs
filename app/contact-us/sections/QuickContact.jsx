const QuickContactFeatures = [
  {
    title: "Reservations",
    description: "24×7 booking  support",
    image: "/assets/images/icon/natural-ingredients-iocn.png",
    alt: "Reservations",
    cardClass: "media-resource-card-brand",
    iconClass: "media-resource-icon-brand",
  },
  {
    title: "Customer Support",
    description: "Booking assistance & general enquiries",
    image: "/assets/images/icon/clip-path-group-icon.png",
    alt: "Customer Support",
    cardClass: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
  },
  {
    title: "Group Bookings",
    description: "Corporate, meetings & events",
    image: "/assets/images/icon/operations-icon.png",
    alt: "Group Bookings",
    cardClass: "media-resource-card-executive",
    iconClass: "media-resource-icon-executive",
  },
  {
    title: "Weddings",
    description: "Connect with our wedding specialists",
    image: "/assets/images/icon/people-icon.png",
    alt: "Weddings",
    cardClass: "media-resource-card-factsheet",
    iconClass: "media-resource-icon-factsheet",
  },
  {
    title: "Partnerships",
    description: "Development & franchise enquiries",
    image: "/assets/images/icon/people-icon.png",
    alt: "Partnerships",
    cardClass: "media-resource-card-factsheet",
    iconClass: "media-resource-icon-factsheet",
  },
];

export default function QuickContact() {
  return (
    <section className="media-resources-section contact-quick-section offers-section">
      <div className="srcn-container">
        <div className=" contact-section-heading media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
           Need Help?
          </span>

          <h2 className="destinations-title media-resources-title">
         Quick Contact
          </h2>
        </div>

        <div className="choose-sarovar-grid contact-quick-wrapper">
          {QuickContactFeatures.map((feature, index) => (
            <article
              className={`media-resource-card "contact-quick-card ${feature.cardClass}`}
              key={`${feature.title}-${index}`}
            >
              <div
                className={`media-resource-icon contact-quick-icon ${feature.iconClass}`}
              >
                <img
                  src={feature.image}
                  alt={feature.alt}
                />
              </div>

              <div className="media-resource-content contact-quick-content">
                <h3 className="media-resource-name discover-wraper-card__name">
                  {feature.title}
                </h3>

                <p className="media-resource-description discover-wraper-card__desc">
                  {feature.description}
                </p>
                <div className="contact-quick-arrow">
                  <i class="fa fa-long-arrow-right" aria-hidden="true"></i>

                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}