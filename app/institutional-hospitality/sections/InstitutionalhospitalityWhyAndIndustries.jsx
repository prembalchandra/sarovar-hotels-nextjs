"use client";

const whyChooseList = [
  {
    id: 1,
    title: "Extensive Hotel Network",
    description: "140+ hotels across business and leisure destinations.",
  },
  {
    id: 2,
    title: "Corporate Rates",
    description: "Exclusive pricing and long-term benefits.",
  },
  {
    id: 3,
    title: "Flexible Booking",
    description: "Tailored solutions for every organisation.",
  },
  {
    id: 4,
    title: "Modern Meeting Facilities",
    description: "Intuitive venues for business gatherings.",
  },
  {
    id: 5,
    title: "Trusted Hospitality",
    description: "30+ years of hospitality across India.",
  },
];

const industriesList = [
  {
    id: 1,
    title: "Information Technology",
    icon: "/assets/images/icon/Information-technology-icon-img.png",
  },
  {
    id: 2,
    title: "Manufacturing",
    icon: "/assets/images/icon/manufacturing-icon-img.png",
  },
  {
    id: 3,
    title: "Banking & Financial Services",
    icon: "/assets/images/icon/banking-icon-img.png",
  },
  {
    id: 4,
    title: "Healthcare",
    icon: "/assets/images/icon/healthcare-icon-img.png",
  },
  {
    id: 5,
    title: "Pharmaceuticals",
    icon: "/assets/images/icon/pharmaceuticals-icon-img.png",
  },
  {
    id: 6,
    title: "Education",
    icon: "/assets/images/icon/education-icon-img.png",
  },
  {
    id: 7,
    title: "Government & Public Sector",
    icon: "/assets/images/icon/government-icon-img.png",
  },
  {
    id: 8,
    title: "Infrastructure & Construction",
    icon: "/assets/images/icon/infrastructure-icon-img.png",
  },
];

export default function InstitutionalhospitalityWhyAndIndustries() {
  return (
    <section className="inst-dual-section">
      <div className="inst-dual-container">
        <div className="inst-dual-grid">
          <div className="inst-why-card">
            <div className="inst-why-content">
              <span className="inst-why-kicker">
                WHY CHOOSE US
              </span>

              <h2 className="inst-why-title">
                Why Organisations <br />
                Choose Sarovar Hotels
              </h2>

              <div className="inst-why-list">
                {whyChooseList.map((item) => (
                  <div
                    className="inst-why-item"
                    key={item.id}
                  >
                    <div className="inst-why-bullet">
                      <img
                        src="/assets/images/icon/check-icon-img.png"
                        alt="Check"
                        width={20}
                        height={20}
                      />
                    </div>
                    <div className="inst-why-info">
                      <h4 className="inst-why-item-title">
                        {item.title}
                      </h4>
                      <p className="inst-why-item-desc">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="inst-why-bg-img">
              <img
                src="/assets/images/brands-modern-hotel.png"
                alt="Sarovar Hotels Building"
                className="inst-why-bg-image"
              />
            </div>
          </div>
          <div className="inst-industries-card">
            <div className="inst-ind-left">
              <span className="destinations-kicker inst-ind-kicker inst-why-kicker">
                SERVING DIVERSE INDUSTRIES
              </span>

              <h2 className="destinations-title inst-ind-title inst-why-title">
                Supporting Diverse 
                Organisations
              </h2>

              <div className="inst-ind-list">
                {industriesList.map((ind) => (
                  <div
                    className="inst-ind-item"
                    key={ind.id}
                  >
                    <div className="inst-ind-icon">
                      <img
                        src={ind.icon}
                        alt={ind.title}
                      />

                    </div>
                    <span className="inst-ind-name">
                      {ind.title}
                    </span>

                  </div>
                ))}
              </div>
            </div>
            <div className="inst-ind-person-wrap">

              <img
                src="/assets/images/partner-man-img.png"
                alt="Corporate Hospitality Executive"

                className="inst-ind-person-img"
              />

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}