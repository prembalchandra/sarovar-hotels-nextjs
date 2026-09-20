"use client";

import Link from "next/link";
import { useState } from "react";


const events = [
  {
    title: "Happy Happenings",
    subtitle: "@Sarovar Hotel",
    description:
      "A special occasion demands a special venue. And the banquet and conference halls at Sarovar properties offer just what you seek! The spacious and grand banquet halls are ideal for hosting...",
    image: "/assets/images/perfect-event-img2.png",
  },
  {
    title: "Luxury Stay",
    subtitle: "@Sarovar Hotel",
    description:
      "Enjoy premium rooms, luxury suites, excellent hospitality and unforgettable experiences during your stay.",
    image: "/assets/images/perfect-event-img1.png",
  },
  {
    title: "Grand Celebrations",
    subtitle: "@Sarovar Hotel",
    description:
      "Celebrate your special moments in beautifully designed venues with exceptional service and thoughtful hospitality.",
    image: "/assets/images/perfect-event-img3.png",
  },
];

export default function PerfectEventArea() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="perfect-event-area">
      <div className="srcn-container">

        {/* =========================
            HEADER
        ========================== */}
        <div className="unbeatable-value-header">
          <span className="destinations-kicker">
            Events
          </span>

          <h2 className="destinations-title">
            Plan Your Perfect Event
          </h2>
        </div>

        {/* =========================
            EVENT CARDS
        ========================== */}
        <div className="perfect-event-happenings">
          {events.map((event, index) => (
            <div
              key={index}
              className={`perfect-event-card ${
                activeIndex === index ? "active" : ""
              }`}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
            >
              <div className="perfect-event-card-wrapper">

                {/* IMAGE */}
                <div className="perfect-event-image">
                  <img
                    src={event.image}
                    alt={event.title}
                  />
                </div>

                {/* CONTENT */}
                <div className="perfect-event-content">
                  <div className="perfect-event-box">

                    <div className="perfect-event-inner">
                      <h2>{event.title}</h2>

                      <h4>{event.subtitle}</h4>

                      <p>{event.description}</p>
                    </div>

                    {/* BUTTON */}
                    <div className="perfect-event-btn">
                      <Link
                        href="/events"
                        className="common-btn-area"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Explore More
                      </Link>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}