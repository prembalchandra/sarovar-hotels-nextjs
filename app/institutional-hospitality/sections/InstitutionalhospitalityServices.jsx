const familyExperiences = [
  {
    id: 1,
    title: "Corporate Room Rates",
    description:
      "Negotiated pricing for frequent business travel.",
    icon: "/assets/images/icon/corporate-room-rates.png",
    alt: "Corporate Room Rates",
  },
  {
    id: 2,
    title: "Long Stay Programmes",
    description:
      "Comfortable accommodation for extended assignments.",
    icon: "/assets/images/icon/free-room-upgrade-icon-img.png",
    alt: "Long Stay Programmes",
  },
  {
    id: 3,
    title: "Group Bookings",
    description:
      "Efficient room blocks for teams, delegations and events.",
    icon: "/assets/images/icon/group-bookings-iocn-img.png",
    alt: "Group Bookings",
  },
  {
    id: 4,
    title: "Meetings & Conferences",
    description:
      "Modern venues supported by professional event services.",
    icon: "/assets/images/icon/meetings-conferences-icon-img.png",
    alt: "Meetings & Conferences",
  },
  {
    id: 5,
    title: "Employee Travel Solutions",
    description:
      "Simplified booking and billing for organisations.",
    icon: "/assets/images/icon/employee-travel-solutions-icon-img.png",
    alt: "Employee Travel Solutions",
  },
  {
    id: 6,
    title: "Dedicated Support",
    description:
      "Personalised assistance from enquiry to checkout.",
    icon: "/assets/images/icon/dedicated-support-icon-img.png",
    alt: "Dedicated Support",
  },
];

export default function InstitutionalhospitalityServices() {
  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">

        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            OUR SOLUTIONS
          </span>

          <h2 className="destinations-title media-resources-title">
            Flexible Hospitality Services
          </h2>
        </div>

        <div className="family-holidays-grid">
          {familyExperiences.map((item) => (
            <article
              key={item.id}
              className="media-resource-card"
            >
              <div className="media-resource-icons">
                <img
                  src={item.icon}
                  alt={item.alt}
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