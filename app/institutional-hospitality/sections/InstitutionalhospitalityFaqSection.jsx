"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What organisations are eligible for institutional hospitality partnerships?",
    answer:
      "Sarovar Hotels partners with corporate enterprises, government bodies, PSUs, educational institutions, healthcare organisations, airline crews, and sports delegations for customised rates and tailored hospitality solutions.",
  },
  {
    question: "How can our organisation set up corporate rates or a tie-up?",
    answer:
      "You can contact our dedicated corporate sales team or submit an enquiry through our contact page. Our team will assist you with tailored proposals, preferred corporate room pricing, and centralized billing agreements.",
  },
  {
    question: "Can we book multiple rooms, group delegations, or long-term extended stays?",
    answer:
      "Yes, we specialize in group room blocks, delegation accommodations, and extended project stays with flexible booking conditions, discounted long-stay rates, and customized meal plans across 140+ properties.",
  },
  {
    question: "Are meeting venues and conference facilities available for corporate events?",
    answer:
      "Yes, our hotels across India and international destinations offer modern conference halls, boardrooms, and banquet venues equipped with audio-visual equipment, high-speed Wi-Fi, and tailored catering services.",
  },
  {
    question: "What billing and payment options are available for institutional partners?",
    answer:
      "We offer flexible corporate billing, centralized invoicing, credit facility arrangements (subject to corporate agreement), and multiple secure direct payment methods.",
  },
  {
    question: "Can I modify or cancel a reservation?",
    answer:
      "Yes, reservations can be easily modified or cancelled according to the corporate agreement and cancellation policy applicable to your booking.",
  },
];

export default function InstitutionalhospitalityFaqSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section className="fqa-section-area">
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker">QUESTIONS &amp; ANSWERS</span>
          <h2 className="destinations-title media-resources-title">
            Frequently Asked Questions
          </h2>
        </div>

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

                    <span
                      className="faq-icon"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "24px",
                        lineHeight: 1,
                        transform: isActive ? "rotate(45deg)" : "rotate(0deg)",
                        transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className="faq-answer"
                    style={{
                      maxHeight: isActive ? "400px" : "0px",
                      opacity: isActive ? 1 : 0,
                      overflow: "hidden",
                      transition: "max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease, padding 0.3s ease",
                      padding: isActive ? "6px 15px 18px" : "0 15px",
                    }}
                  >
                    <p style={{ margin: 0, lineHeight: "1.7", color: "#334155", fontSize: "14.5px" }}>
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