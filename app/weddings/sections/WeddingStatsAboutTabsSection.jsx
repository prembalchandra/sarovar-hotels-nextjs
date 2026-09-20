"use client";

const weddingStats = [
  {
    number: "80+",
    label: "Wedding Venues",
  },
  {
    number: "50+",
    label: "Destinations",
  },
  {
    number: "Dedicated",
    label: "Wedding Experts",
  },
  {
    number: "Trusted by",
    label: "Thousands of Families",
  },
];

export default function WeddingStatsAboutTabsSection() {
  return (
    <section className="wedding-stats about-tabs-section">
      <div className="srcn-container">
        <div className="wedding-stats-container">
          {weddingStats.map((stat, index) => (
            <div
              className="wedding-stat-item"
              key={`${stat.number}-${index}`}
            >
              <strong>{stat.number}</strong>

              <span>{stat.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}