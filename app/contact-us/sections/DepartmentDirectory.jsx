const departments = [
  {
    title: "Central Reservation",
    description: "24×7 Booking Support",
    linkText: "reservations@sarovarhotels.com",
    link: "mailto:reservations@sarovarhotels.com",
    image: "/assets/images/icon/convenient-icon-img.png",
    iconClass: "reservation-icon",
  },
  {
    title: "Human Resources",
    description: "Careers & Recruitment",
    linkText: "careers@sarovarhotels.com",
    link: "mailto:careers@sarovarhotels.com",
    image: "/assets/images/icon/mountain-icon-img.png",
    iconClass: "hr-icon",
  },
  {
    title: "Sr. Vice President – Development",
    description: "POC: Rajesh Ranjan",
    linkText: "rajesh@sarovarhotels.com",
    link: "mailto:rajesh@sarovarhotels.com",
    image: "/assets/images/icon/heritage-icon.png",
    iconClass: "development-icon",
  },
  {
    title: "Corporate Communication",
    description: "Press Contacts",
    linkText: "prs@sarovarhotels.com",
    link: "mailto:prs@sarovarhotels.com",
    image: "/assets/images/icon/communication-icon-img.png",
    iconClass: "communication-icon",
  },
  {
    title: "Guest Feedback",
    description: "Share your experience",
    linkText: "guestcomment@sarovarhotels.com",
    link: "mailto:guestcomment@sarovarhotels.com",
    image: "/assets/images/icon/exciting-icon-img.png",
    iconClass: "feedback-icon",
  },
];

export default function DepartmentDirectory() {
  return (
    <section className="department-directory-section">
      <div className="srcn-container contact-container">

        <div className="contact-section-heading">
          <h2 className="destinations-title">Department Directory</h2>
        </div>

        <div className="department-directory-grid">
          {departments.map((department, index) => (
            <article
              className={`department-card ${department.iconClass}`}
              key={index}
            >
              <div className="department-card-icon">
                <img
                  src={department.image}
                  alt={department.title}
                />
              </div>

              <h3>{department.title}</h3>

              <p>{department.description}</p>

              <a
                href={department.link}
                className="department-card-link"
              >
                <span className="department-link-icon">
                 <img src="/assets/images/icon/phone-icon-img.png"/>                </span>

                <span>{department.linkText}</span>
              </a>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}