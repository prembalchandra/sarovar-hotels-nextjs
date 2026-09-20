"use client";

import { useState } from "react";
import Link from "next/link";

const announcements = [
  {
    slug: "sarovar-premiere-opens-in-rishikesh",
    image: "/assets/images/media-press-releases1.png",
    alt: "Sarovar Premiere Opens in Rishikesh",
    category: "Hotel Openings",
    title: "Sarovar Premiere Opens in Rishikesh",
    date: "30 JUL 2026",
    description:
      "Experience elevated comfort at Sarovar Hotels' newest destination in Uttarakhand.",
  },
  {
    slug: "celebrating-25-years-of-hospitality-excellence",
    image: "/assets/images/media-press-releases2.png",
    alt: "Celebrating 25 Years of Hospitality Excellence",
    category: "Brand Announcement",
    title: "Celebrating 25 Years of Hospitality Excellence",
    date: "30 JUL 2026",
    description:
      "Celebrating 25 years of exceptional hospitality and memorable guest experiences.",
  },
  {
    slug: "honoured-for-excellence-in-guest-experience",
    image: "/assets/images/media-press-releases3.png",
    alt: "Honoured for Excellence in Guest Experience",
    category: "Awards & Recognition",
    title: "Honoured for Excellence in Guest Experience",
    date: "30 JUL 2026",
    description:
      "Recognised for exceptional hospitality and guest satisfaction.",
  },
  {
    slug: "new-sustainability-initiative-across-hotels",
    image: "/assets/images/media-press-releases4.png",
    alt: "New Sustainability Initiative Across Hotels",
    category: "ESG Impact",
    title: "New Sustainability Initiative Across Hotels",
    date: "30 JUL 2026",
    description:
      "Driving sustainable hospitality through responsible practices across all hotels.",
  },
  {
    slug: "strategic-partnership-with-tourism-board",
    image: "/assets/images/media-press-releases5.png",
    alt: "Strategic Partnership With Tourism Board",
    category: "Partnership",
    title: "Strategic Partnership With Tourism Board",
    date: "30 JUL 2026",
    description:
      "Strengthening tourism through strategic partnerships and shared growth.",
  },
  {
    slug: "new-executive-leadership-appointment",
    image: "/assets/images/media-press-releases6.png",
    alt: "New Executive Leadership Appointment",
    category: "Executive Team",
    title: "New Executive Leadership Appointment",
    date: "30 JUL 2026",
    description:
      "Expanding leadership to elevate guest experiences and performance.",
  },
];

const ITEMS_PER_PAGE = 6;

export default function AnnouncementsSectionOffersSection() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(
    announcements.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentAnnouncements = announcements.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <section className="blog-section offers-section  media-announcements-sec">
      <div className="srcn-container">
        <div className="heading">
          <span className="destinations-kicker">ANNOUNCEMENTS</span>
          <h2 className="destinations-title">Press Releases</h2>
        </div>
        <div className="blog-grid blogs-grid">
          {currentAnnouncements.map((item, index) => (
            <article className="blog-card announcement-card" key={index}>
              <div className="blog-card-img">
                <span className="blog-category media-category-name">
                  {item.category}
                </span>
                <img
                  src={item.image}
                  alt={item.alt}
                />
              </div>

              <div className="blog-card-body">
                <h3 className="blog-name">
                  {item.title}
                </h3>
                <div className="media-update-date ">
                  <i className="fa-regular fa-calendar"></i>
                  {item.date}
                </div>

                <p className="blog-sub">
                  {item.description}
                </p>

                <div className="blog-actions">
                  <Link
                    href={`/media-press-releases/${item.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "#c84228",
                      color: "#ffffff",
                      fontSize: "0.72rem",
                      fontWeight: "700",
                      letterSpacing: "0.6px",
                      textTransform: "uppercase",
                      padding: "9px 20px",
                      borderRadius: "20px",
                      textDecoration: "none",
                      boxShadow: "0 4px 12px rgba(200, 66, 40, 0.25)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span>READ MORE</span>
                    <i className="fa fa-external-link" style={{ fontSize: "0.7rem" }}></i>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="blog-pagination">
            <button
              className="pagination-btn prev-btn"
              type="button"
              aria-label="Previous"
              onClick={handlePrevious}
              disabled={currentPage === 1}
            >
              <i className="fa fa-angle-left"></i>
            </button>
            <div className="pagination-numbers">
              {Array.from(
                { length: totalPages },
                (_, index) => {
                  const page = index + 1;

                  return (
                    <button
                      key={page}
                      type="button"
                      className={`pagination-number ${
                        currentPage === page
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        handlePageChange(page)
                      }
                    >
                      {page}
                    </button>
                  );
                }
              )}
            </div>

            <button
              className="pagination-btn next-btn"
              type="button"
              aria-label="Next"
              onClick={handleNext}
              disabled={currentPage === totalPages}
            >
              <i className="fa fa-angle-right"></i>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}