"use client";

const steps = [
  {
    icon: "fa fa-clipboard",
    title: "Submit Your Enquiry",
    description:
      "Tell us about your business and partnership requirements.",
  },
  {
    icon: "fa fa-handshake-o",
    title: "Consultation",
    description:
      "Our partnership team will understand your objectives.",
  },
  {
    icon: "fa fa-file-text-o",
    title: "Custom Proposal",
    description:
      "Receive a tailored business proposal.",
  },
  {
    icon: "fa fa-line-chart",
    title: "Grow Together",
    description:
      "Deliver exceptional hospitality with Sarovar Hotels.",
  },
];

export default function PartherWork() {
  return (
    <section className="purpose-sections purpose-section-banner" >
 
  
      <div className="purpose-overlay"></div>

      <div className="srcn-container">
        <div className="purpose-container">
          <div className="purpose-heading">
            <span className="purpose-kicker">
              HOW IT WORKS
            </span>

            <h2>Partner in Four Simple Steps</h2>
          </div>
          <div className="purpose-counter-grid purpose-counter-wrok-grid">

            {steps.map((item, index) => (
              <div
                className={`purpose-card purpose-card-${index + 1}`}
                key={item.title}
              >
                <div className="purpose-icon">
                  <i className={item.icon}></i>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}