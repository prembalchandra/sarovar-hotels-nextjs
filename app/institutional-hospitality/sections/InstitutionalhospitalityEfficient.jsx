import Image from "next/image";

const rewardHowWorksData = [
  {
    cardClass: "media-resource-card-brand",
    iconClass: "media-resource-icon-brand",
    icon: "/assets/images/icon/connect-icon.png",
    iconAlt: "Connect",
    title: "Connect",
    description:
      "Tell us about your organisation and hospitality requirements.",
  },
  {
    cardClass: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
    icon: "/assets/images/icon/customise-icon.png",
    iconAlt: "Customise",
    title: "Customise",
    description:
      "We'll create a tailored accommodation and pricing solution.",
  },
  {
    cardClass: "media-resource-card-executive",
    iconClass: "media-resource-icon-executive",
    icon: "/assets/images/icon/confirm-icon.png",
    iconAlt: "Confirm",
    title: "Confirm",
    description:
      "Receive a dedicated proposal and seamless booking support.",
  },
  {
    cardClass: "media-resource-card-factsheet",
    iconClass: "media-resource-icon-factsheet",
    icon: "/assets/images/icon/personalised-experiences-icon-img.png",
    iconAlt: "Experience",
    title: "Experience",
    description:
      "Enjoy exceptional hospitality backed by professional service.",
  },
];

export default function InstitutionalhospitalityEfficient() {
  return (
    <section className="media-resources-section offers-section reward-how-works">
      <div className="srcn-container">

        {/* Heading */}
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            OUR PROCESS
          </span>

          <h2 className="destinations-title media-resources-title">
            Simple. Flexible. Efficient.
          </h2>
        </div>

        {/* Cards */}
        <div className="media-resources-grid">
          {rewardHowWorksData.map((item) => (
            <article
              key={item.title}
              className={`media-resource-card ${item.cardClass}`}
            >
              <div className="media-resource-iconsss media-resource-icons">
                <img
                  src={item.icon}
                  alt={item.iconAlt}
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