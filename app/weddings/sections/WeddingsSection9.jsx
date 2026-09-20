"use client";

import { useEffect, useState } from "react";
export default function WeddingsSection9({
  isOpen = false,
  onClose,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    wedding_date: "",
    location: "",
    guests: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isOpen) {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };


  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Wedding Proposal:", formData);

    setSubmitted(true);

    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        wedding_date: "",
        location: "",
        guests: "",
        message: "",
      });

      setSubmitted(false);
      onClose?.();
    }, 2000);
  };
  if (!isOpen) {
    return null;
  }


  return (
    <div
      className="wedding-popup-overlay"
      onClick={onClose}
    >
      <div
        className="wedding-popup"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="wedding-popup-close"
          aria-label="Close popup"
          onClick={onClose}
        >
          &times;
        </button>
        <div className="wedding-popup-image">
          <img
            src="/assets/images/wedding-popup-img.jpg"
            alt="Wedding Hotel"
            fill
            priority
          />
        </div>
        <div className="wedding-popup-content">
          <div className="wedding-popup-heading">
            <span>
              REQUEST A PROPOSAL
            </span>
            <h2>
              Let's Start Planning
              <br />
              Your Dream Wedding
            </h2>
            <p>
              Share your plans for a personalised wedding proposal.
            </p>
          </div>
          <form
            className="wedding-proposal-form"
            onSubmit={handleSubmit}
          >
            <div className="wedding-form-grid">
              <div className="wedding-form-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="wedding-form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                />
              </div>
              <div className="wedding-form-group">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                />
              </div>
              <div className="wedding-form-group wedding-date-field">
                <input
                  type="date"
                  name="wedding_date"
                  value={formData.wedding_date}
                  onChange={handleChange}
                  aria-label="Wedding Date"
                />
              </div>
              <div className="wedding-form-group">
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Preferred Location"
                />
              </div>
              <div className="wedding-form-group wedding-select-field">
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Estimated Number of Guests
                  </option>
                  <option value="1-50">
                    1 - 50
                  </option>
                  <option value="51-100">
                    51 - 100
                  </option>
                  <option value="101-200">
                    101 - 200
                  </option>
                  <option value="201-300">
                    201 - 300
                  </option>
                  <option value="300+">
                    300+
                  </option>
                </select>
              </div>
            </div>
            <div className="wedding-form-group wedding-textarea">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell Us About Your Wedding"
                rows={4}
              />
            </div>
            <div className="wedding-submit-area">
              <button type="submit">

                {submitted
                  ? "REQUEST SENT ✓"
                  : "SUBMIT REQUEST"}

              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}