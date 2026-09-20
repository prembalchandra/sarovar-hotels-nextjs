"use client";

import { useState } from "react";

const categories = [
  { id: "reservations", label: "RESERVATIONS & BOOKINGS" },
  { id: "checkin", label: "CHECK-IN & CHECK-OUT" },
  { id: "rooms", label: "ROOMS & STAY" },
  { id: "payments", label: "PAYMENTS & POLICIES" },
  { id: "rewards", label: "SAROVAR REWARDS" },
  { id: "meetings", label: "MEETINGS & EVENTS" },
];

const faqCategoriesData = {
  reservations: [
    {
      question: "How can I book a stay at Sarovar Hotels?",
      answer:
        "You can book your stay directly through our official website sarovarhotels.com, by calling our central reservations desk (+91 11 2341 5000), or by contacting the individual hotel directly.",
    },
    {
      question: "Can I modify or cancel my reservation online?",
      answer:
        "Yes, you can modify or cancel your booking online by visiting the 'Manage Booking' section on our website or by contacting our customer support team. Cancellation policies depend on the rate plan selected at the time of booking.",
    },
    {
      question: "Will I receive an instant booking confirmation voucher?",
      answer:
        "Yes, a digital booking confirmation voucher with your reservation ID, hotel address, and stay details will be sent immediately to your registered email address and mobile number via SMS/WhatsApp.",
    },
    {
      question: "Can I book multiple rooms in one single reservation?",
      answer:
        "Yes, you can reserve up to 5 rooms in a single booking on our website. For larger group bookings exceeding 5 rooms, please contact our corporate sales team for special group rates.",
    },
    {
      question: "Are special requests (early check-in, quiet room, high floor) guaranteed?",
      answer:
        "Special requests can be entered during the online booking process. While we make every effort to honor your preferences, they are subject to room availability upon arrival.",
    },
    {
      question: "How do I check the status of my existing reservation?",
      answer:
        "You can view your booking status anytime by entering your confirmation number and email address on our website's 'Manage Reservation' page.",
    },
  ],
  checkin: [
    {
      question: "What are the standard check-in and check-out times across Sarovar Hotels?",
      answer:
        "Our standard check-in time is 2:00 PM and check-out time is 12:00 PM (noon). Early check-in or late check-out is subject to room availability upon request.",
    },
    {
      question: "What government photo ID proofs are required during check-in?",
      answer:
        "All adult guests must present a valid government-issued photo ID with address proof (Passport, Aadhaar Card, Driving License, or Voter ID). Foreign nationals must present a valid passport and Indian visa.",
    },
    {
      question: "Is early check-in or late check-out available upon request?",
      answer:
        "Yes, early check-in and late check-out can be requested. Nominal charges may apply depending on arrival/departure time and room availability.",
    },
    {
      question: "What is the minimum age requirement to check in to a hotel room?",
      answer:
        "Primary guests must be at least 18 years of age to check in to any Sarovar hotel or resort property.",
    },
    {
      question: "Can I store my luggage at the hotel before check-in or after check-out?",
      answer:
        "Yes, complimentary secure luggage storage is available at the front desk for resident guests prior to check-in or following check-out.",
    },
  ],
  rooms: [
    {
      question: "What in-room amenities are complimentary during my stay?",
      answer:
        "Complimentary amenities include high-speed Wi-Fi, packaged drinking water, tea/coffee maker, electronic room safe, premium toiletries, satellite TV, and daily housekeeping.",
    },
    {
      question: "Do Sarovar Hotels offer 24-hour room service and in-room dining?",
      answer:
        "Yes, round-the-clock 24/7 in-room dining service featuring local and international cuisine is available at Sarovar Hotels and Resorts.",
    },
    {
      question: "Are extra beds or baby cribs available for families travelling with children?",
      answer:
        "Yes, extra rollaway beds and baby cots can be provided in eligible room categories upon request (nominal charge applies for extra rollaway beds).",
    },
    {
      question: "Is high-speed Wi-Fi internet complimentary for resident guests?",
      answer:
        "Yes, high-speed Wi-Fi internet access is complimentary for all guests staying at Sarovar Hotels.",
    },
    {
      question: "Are pet-friendly rooms available at Sarovar Hotels & Resorts?",
      answer:
        "Select Sarovar leisure resorts offer pet-friendly accommodations. Please check specific property policies or contact the hotel prior to booking.",
    },
  ],
  payments: [
    {
      question: "What payment methods are accepted at Sarovar Hotels?",
      answer:
        "We accept major credit cards (Visa, MasterCard, Amex), debit cards, Net Banking, UPI (Google Pay, PhonePe, Paytm), and cash payments at reception desks.",
    },
    {
      question: "Can I reserve a room without paying an advance deposit?",
      answer:
        "Flexible Best Available Rates allow you to guarantee your booking with a credit card and pay directly at the hotel desk upon arrival.",
    },
    {
      question: "What is the refund processing timeline for cancelled bookings?",
      answer:
        "Refunds for eligible cancellations are initiated immediately and credited back to your original payment account within 5 to 7 business days.",
    },
    {
      question: "Are GST taxes included in the room rates shown online?",
      answer:
        "Room rates shown during initial search exclude applicable GST. Applicable statutory taxes are transparently itemized before final booking confirmation.",
    },
  ],
  rewards: [
    {
      question: "What is Sarovar Rewards and how can I join the loyalty program?",
      answer:
        "Sarovar Rewards is our complimentary guest loyalty program. You can sign up for free on our website to enjoy instant member discounts, reward points, and member perks.",
    },
    {
      question: "How do I earn reward points on my room bookings and dining expenses?",
      answer:
        "Members earn Sarovar Reward points on every direct room booking made at sarovarhotels.com and on eligible food and beverage spending at hotel restaurants.",
    },
    {
      question: "How can I redeem my earned Sarovar Rewards points?",
      answer:
        "Accumulated reward points can be redeemed for free room nights, room upgrades, dining vouchers, or partner reward catalog items.",
    },
    {
      question: "What exclusive tier benefits do Sarovar Rewards members receive?",
      answer:
        "Benefits include member-only rate discounts, complimentary room upgrades, early check-in / late check-out privileges, and priority customer support.",
    },
  ],
  meetings: [
    {
      question: "How do I request a custom quote for corporate conferences or weddings?",
      answer:
        "You can fill out our quick RFP form on the Meetings or Weddings page, or contact our dedicated Regional Sales Offices for tailor-made event packages.",
    },
    {
      question: "What AV and technical facilities are available in Sarovar banquet halls?",
      answer:
        "Our banquet spaces feature high-definition projectors, LED video walls, surround sound audio systems, high-speed Wi-Fi, stage lighting, and technical support.",
    },
    {
      question: "Do Sarovar Hotels offer customized catering and menu planning for events?",
      answer:
        "Yes, our master chefs design customized multi-cuisine menus (Indian, Continental, Oriental, Live Counters) tailored to your event preferences.",
    },
    {
      question: "Is a dedicated event manager assigned for conference and wedding bookings?",
      answer:
        "Yes, a dedicated Sarovar Event Manager oversees your event from initial planning through execution to ensure flawless operations.",
    },
  ],
};

export default function FqaContent() {
  const [activeTab, setActiveTab] = useState("reservations");
  const [activeIndex, setActiveIndex] = useState(null);

  const currentFaqs = faqCategoriesData[activeTab] || [];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setActiveIndex(null);
  };

  const handleFaqClick = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section className="fqa-section-area" style={{ padding: "4rem 0" }}>
      <div className="srcn-container">
        {/* Section Heading */}
        <div className="press-release-conter media-resources-heading" style={{ textAlign: "center", marginBottom: "2rem" }}>
          <span className="destinations-kicker">GOT QUESTIONS?</span>
          <h2 className="destinations-title media-resources-title">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Category Tabs */}
        <div
          className="faq-tabs-wrapper"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "12px",
            margin: "1.5rem 0 2.5rem 0",
          }}
        >
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`faq-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => handleTabChange(cat.id)}
                style={{
                  padding: "12px 26px",
                  borderRadius: "30px",
                  fontSize: "0.82rem",
                  fontWeight: "700",
                  letterSpacing: "0.6px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                  border: isActive ? "1px solid #c84228" : "1px solid #e2e8f0",
                  background: isActive ? "#c84228" : "#ffffff",
                  color: isActive ? "#ffffff" : "#2d3748",
                  boxShadow: isActive
                    ? "0 4px 16px rgba(200, 66, 40, 0.35)"
                    : "0 2px 6px rgba(0, 0, 0, 0.04)",
                  transform: isActive ? "scale(1.03)" : "scale(1)",
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* FAQ Accordion List */}
        <div className="faq-container" style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div className="faq-list" key={activeTab} style={{ animation: "faqFadeIn 0.35s ease" }}>
            {currentFaqs.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  className={`faq-item ${isActive ? "active" : ""}`}
                  key={`${activeTab}-${index}`}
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
                    onClick={() => handleFaqClick(index)}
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
                      transition: "color 0.2s ease, background 0.2s ease",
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
                        lineHeight: "1",
                      }}
                    >
                      {isActive ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className="faq-answer"
                    style={{
                      maxHeight: isActive ? "400px" : "0px",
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