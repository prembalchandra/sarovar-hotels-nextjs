import Link from "next/link";

const pressReleases = [
  {
    image: "/assets/images/sarovar-premiere-rishikesh.png",
    imageAlt: "Sarovar Premiere Opens in Rishikesh",
    title: "Sarovar Premiere Opens in Rishikesh",
    date: "30 JUL 2026",
    description:
      "Experience elevated comfort at Sarovar Hotels' newest destination in Uttarakhand.",
  },
];

export default function PressReleaseSectionMeetingsArea() {
  return (
    <section className="press-release-section meetings-area">
      <div className="srcn-container">
        <div className="press-release-conter">
          <span className="destinations-kicker">Latest News</span>

          <h2 className="destinations-title">In the Spotlight</h2>
        </div>

        <div className="press-release-container">
          {pressReleases.map((release) => (
            <div className="press-release-card" key={release.title}>
              <div className="press-release-image">
                <img
                  src={release.image}
                  alt={release.imageAlt}
                />
              </div>

              <div className="press-release-content">
                <h2 className="destinations-title">
                  {release.title}
                </h2>

                <div className="press-release-date">
                  <i className="fa-regular fa-calendar"></i>
                  <span>{release.date}</span>
                </div>

                <p className="stay-content-tilte">
                  {release.description}
                </p>

                <div className="press-release-btn-wrapper">
                  <Link
                    href="/media-press-releases"
                    className="press-release-btn common-btn-area"
                  >
                    ALL PRESS RELEASES
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}