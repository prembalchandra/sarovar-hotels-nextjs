export default function MediaContactSection() {
  const regionalContacts = [
    {
      title: "North India",
      cities: ["Delhi", "Chandigarh", "Jaipur", "Lucknow"],
      email: "media.north@sarovarhotels.com",
    },
    {
      title: "South India",
      cities: ["Bengaluru", "Chennai", "Hyderabad", "Kochi"],
      email: "media.south@sarovarhotels.com",
    },
    {
      title: "West & East India",
      cities: ["Mumbai", "Goa", "Kolkata", "Bhubaneswar"],
      email: "media.regional@sarovarhotels.com",
    },
  ];

  return (
    <section className="media-contact-section">
      <div className="srcn-container">
        <div className="media-contact-container">

          {/* Heading */}
          <div className="media-contact-heading">
            <span className="small-title destinations-kicker">
              REGIONAL MEDIA CONTACTS
            </span>

            <h2 className="destinations-title">
              Find the Right Team
            </h2>
          </div>
          <div className="media-contact-grid">
            {regionalContacts.map((region) => (
              <div
                className="media-contact-card"
                key={region.title}
              >
                <h3>{region.title}</h3>

                <div className="city-list-inner">
                  <ul className="city-list">
                    {region.cities.map((city) => (
                      <li className="city-tag" key={city}>
                        <a href="/media-contacts">
                          {city}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`mailto:${region.email}`}
                  className="contact-email"
                >
                  <i className="fa-solid fa-envelope email-icon"></i>

                  <span>{region.email}</span>
                </a>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}