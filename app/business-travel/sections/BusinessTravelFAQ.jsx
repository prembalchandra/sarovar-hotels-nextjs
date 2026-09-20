"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How can I book a stay at Sarovar Hotels?",
    answer:
      "You can book your stay through our official website, by contacting the hotel directly, or through our authorized booking partners.",
  },
  {
    question: "Can I modify or cancel my reservation?",
    answer:
      "Yes. Reservations can be modified or cancelled according to the cancellation and modification policy applicable to your booking.",
  },
  {
    question: "Will I receive a booking confirmation?",
    answer:
      "Yes, a confirmation will be sent to your registered email address or mobile number after your booking is successfully completed.",
  },
  {
    question: "Can I book multiple rooms in one reservation?",
    answer:
      "Yes, multiple rooms can be booked in a single reservation, subject to availability.",
  },
  {
    question: "Are special requests guaranteed?",
    answer:
      "Special requests are subject to availability and cannot always be guaranteed.",
  },
];

export default function BusinessTravelFAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <section className="fqa-section-area">
      <div className="srcn-container">

        {/* Heading */}
        <div className="press-release-conter media-resources-heading">
          <h2 className="destinations-title media-resources-title">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ */}
        <div className="faq-container">
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  className={`faq-item ${isActive ? "active" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => handleToggle(index)}
                    aria-expanded={isActive}
                  >
                    <span>{faq.question}</span>

                    <span className="faq-icon">
                      {isActive ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className="faq-answer"
                    style={{
                      display: isActive ? "block" : "none",
                    }}
                  >
                    <p>{faq.answer}</p>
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