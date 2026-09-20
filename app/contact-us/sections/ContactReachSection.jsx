"use client";

import { useState } from "react";
import GoogleMapEmbed from "@/components/UI/GoogleMapEmbed";

const formFields = [
  {
    type: "input",
    name: "name",
    placeholder: "Name",
    required: true,
  },
  {
    type: "select",
    name: "query",
    placeholder: "You Want To Contact",
    required: true,
    options: [
      { value: "reservation", label: "Reservation" },
      { value: "corporate", label: "Corporate Office" },
      { value: "sales", label: "Regional Sales" },
      { value: "support", label: "Guest Support" },
    ],
  },
  {
    type: "input",
    name: "location",
    placeholder: "Your Current Location",
  },
  {
    type: "input",
    name: "email",
    placeholder: "Email",
    inputType: "email",
    required: true,
  },
  {
    type: "input",
    name: "phone",
    placeholder: "Phone",
    inputType: "tel",
  },
  {
    type: "select",
    name: "destination",
    placeholder: "Destination",
    options: [
      { value: "delhi", label: "Delhi NCR" },
      { value: "goa", label: "Goa" },
      { value: "jaipur", label: "Jaipur" },
      { value: "bengaluru", label: "Bengaluru" },
    ],
  },
];

export default function ContactReach() {
  const [formData, setFormData] = useState({
    name: "",
    query: "",
    location: "",
    email: "",
    phone: "",
    destination: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    // API call yahan kar sakte ho
  };

  return (
    <section className="contact-reach-section">
      <div className="srcn-container">
        <div className="contact-reach-panel">

          {/* Background */}
          <img
            src="/assets/images/footer-banner.png"
            alt="Sarovar hotel exterior"
            className="contact-reach-bg"
          />

          <span className="contact-reach-overlay"></span>

          <div className="contact-reach-content">
            <span className="contact-kicker destinations-kicker ">
              Send Us A Message
            </span>

            <h2 className="destinations-title">Reach Out</h2>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="contact-form-grid">

                {/* Form Fields Map */}
                {formFields.map((field) => (
                  <div
                    className="contact-field"
                    key={field.name}
                  >
                    {field.type === "select" ? (
                      <select
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required={field.required}
                      >
                        <option value="">
                          {field.placeholder}
                        </option>

                        {field.options.map((option) => (
                          <option
                            value={option.value}
                            key={option.value}
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.inputType || "text"}
                        name={field.name}
                        placeholder={field.placeholder}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required={field.required}
                      />
                    )}
                  </div>
                ))}

                {/* Textarea */}
                <div className="contact-field contact-field-full">
                  <textarea
                    name="message"
                    placeholder="Query/Feedback"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <button
                type="submit"
                className="contact-submit-btn common-btn-area"
              >
                Send Enquiry
              </button>
            </form>
          </div>

        </div>

        <div style={{ marginTop: "3rem" }}>
          <GoogleMapEmbed
            query="Sarovar Hotels Head Office 6 Bhagwan Dass Road New Delhi"
            height="400px"
            title="Sarovar Hotels Corporate Head Office Location Map"
          />
        </div>
      </div>
    </section>
  );
}