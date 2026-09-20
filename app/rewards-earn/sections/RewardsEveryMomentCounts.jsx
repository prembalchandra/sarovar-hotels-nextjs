"use client";

import { useState } from "react";
import Link from "next/link";

const momentCards = [
  {
    id: 1,
    title: "Stay",
    category: "Hotels & Resorts",
    image: "/assets/images/earn-stay-img.png",
    link: "/hotel-directory",
    btnText: "Explore More",
  },
  {
    id: 2,
    title: "Dine",
    category: "Dining & Restaurants",
    image: "/assets/images/earn-dine-img.png",
    link: "/dining",
    btnText: "Explore More",
  },
  {
    id: 3,
    title: "Celebrate",
    category: "Weddings & Events",
    image: "/assets/images/earn-celebrate-img.png",
    link: "/weddings",
    btnText: "Explore More",
  },
];

export default function RewardsEveryMomentCounts() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="rewards-moments-section">
      <div className="srcn-container">
        {/* Section Heading */}
        <div className="rewards-moments-head">
          <span className="destinations-kicker rewards-moments-kicker">
            EARN THROUGH EVERY EXPERIENCE
          </span>
          <h2 className="destinations-title rewards-moments-title">
            Every Moment Counts
          </h2>
        </div>

        {/* Cards Grid */}
        <div
          className="rewards-moments-grid"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {momentCards.map((card, idx) => {
            const isHovered = hoveredIndex === idx;

            return (
              <Link
                key={card.id}
                href={card.link}
                className={`rewards-moment-card ${isHovered ? "is-hovered" : ""}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
              >
                <div className="rewards-moment-img-box">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="rewards-moment-img"
                  />
                </div>

                <div className="rewards-moment-overlay" />

                <div className="rewards-moment-content">
                  {card.category && (
                    <span className="rewards-moment-category">
                      {card.category}
                    </span>
                  )}
                  <h3 className="rewards-moment-title-text">{card.title}</h3>

                  <div className="rewards-moment-btn-wrap">
                    <span className="rewards-moment-btn">
                      <span>{card.btnText || "Explore More"}</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="rewards-moment-btn-arrow"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
