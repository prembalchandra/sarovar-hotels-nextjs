"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How can I find a Sarovar Hotel in my destination city?",
    answer:
      "You can use the search bar or A-Z alphabetical city directory on this page to instantly filter hotels by city or hotel name.",
  },
  {
    question: "How can I book a stay at Sarovar Hotels?",
    answer:
      "You can book your stay through our official website sarovarhotels.com, by calling our central reservation team, or directly contacting the hotel.",
  },
  {
    question: "Can I modify or cancel my reservation online?",
    answer:
      "Yes. Reservations can be modified or cancelled according to the rate plan and cancellation terms applicable to your booking.",
  },
  {
    question: "Will I receive an instant booking confirmation?",
    answer:
      "Yes, a digital booking confirmation with your reservation details will be sent to your registered email and mobile number immediately.",
  },
  {
    question: "Are special requests (early check-in, high floor) guaranteed?",
    answer:
      "Special requests can be entered during booking and are subject to room availability upon arrival at the hotel.",
  },
];

export default function HotelDirectoryfaq() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section className="fqa-section-area" style={{ padding: "4rem 0" }}>
      <div className="srcn-container">
        {/* Heading */}
        <div className="press-release-conter media-resources-heading" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <span className="destinations-kicker">NEED HELP?</span>
          <h2 className="destinations-title media-resources-title">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ */}
        <div className="faq-container" style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  className={`faq-item ${isActive ? "active" : ""}`}
                  key={faq.question}
                  style={{
                    marginBottom: "1rem",
                    borderRadius: "12px",
                    border: isActive ? "1px solid #c84228" : "1px solid #edf2f7",
                    background: "#ffffff",
                    overflow: "hidden",
                    boxShadow: isActive
                      ? "0 4px 20px rgba(200, 66, 40, 0.08)"
                      : "0 2px 8px rgba(0,0,0,0.02)",
                    transition: "all 0.25s ease",
                  }}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => handleToggle(index)}
                    aria-expanded={isActive}
                    style={{
                      width: "100%",
                      padding: "1.25rem 1.5rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      background: isActive ? "#fffdfb" : "#ffffff",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "1.05rem",
                      fontWeight: "600",
                      color: isActive ? "#c84228" : "#1a202c",
                      textAlign: "left",
                    }}
                  >
                    <span>{faq.question}</span>

                    <span
                      className="faq-icon"
                      style={{
                        fontSize: "1.4rem",
                        fontWeight: "600",
                        marginLeft: "1rem",
                        color: isActive ? "#c84228" : "#718096",
                        transform: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "24px",
                        height: "24px",
                      }}
                    >
                      {isActive ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className="faq-answer"
                    style={{
                      maxHeight: isActive ? "300px" : "0px",
                      opacity: isActive ? 1 : 0,
                      overflow: "hidden",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      padding: isActive ? "0.25rem 1.5rem 1.25rem 1.5rem" : "0 1.5rem",
                    }}
                  >
                    <p style={{ color: "#4a5568", fontSize: "0.95rem", lineHeight: "1.65", margin: 0 }}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}