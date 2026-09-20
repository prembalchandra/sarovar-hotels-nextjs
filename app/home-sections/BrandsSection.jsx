export default function BrandsSection() {
  return (
    <section className="brands-section">
      <div className="brands-containers">

        <div className="brands-top">

          <div className="brands-left">
            <span className="sub-title destinations-kicker">
              OUR BRANDS
            </span>

            <h2 className="destinations-title">
              Stronger Together.
            </h2>
          </div>

          <div className="brands-right">
            <p>
              Together, our brands deliver exceptional hospitality
              experiences with comfort, quality, trust, and care.
            </p>
          </div>

        </div>

        <div className="srcn-container">
          <div className="brands-grid">

            <div className="brand-card">
              <div className="brand-logo">
                <img
                  src="/assets/images/logo/sarovar-logo.png"
                  alt="Sarovar Portico"
                />
              </div>

              <div className="brands-content-area">
                <div className="brands-contnet">
                  <h3>Comfort Meets Contemporary Hospitality</h3>
                  <p>
                    Thoughtfully designed hotels offering modern comforts,
                    business convenience, and warm hospitality across key
                    destinations.
                  </p>
                </div>
              </div>
            </div>

            <div className="brand-card">
              <div className="brand-logo">
                <img
                  src="/assets/images/logo/sarovar-logo.png"
                  alt="Hometel"
                />
              </div>

              <div className="brands-content-area">
                <div className="brands-contnet">
                  <h3>Smart Stays for Modern Travelers</h3>
                  <p>
                    Vibrant, value-driven hotels crafted for today's
                    business and leisure guests seeking comfort and
                    affordability.
                  </p>
                </div>
              </div>
            </div>

            <div className="brand-card">
              <div className="brand-logo">
                <img
                  src="/assets/images/logo/sarovar-logo.png"
                  alt="Royal Tulip"
                />
              </div>

              <div className="brands-content-area">
                <div className="brands-contnet">
                  <h3>Luxury Beyond Expectations</h3>
                  <p>
                    An upscale collection of luxury hotels and resorts
                    delivering refined experiences, elegant accommodations,
                    and exceptional service.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}