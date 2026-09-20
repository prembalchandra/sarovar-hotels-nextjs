"use client";

import Link from "next/link";


export default function StayInspired() {
  return (
    <section className="stay-inspired">
      <div className="srcn-container">
        <div className="stay-grid">
          <div className="stay-col-lift-area">
            <div className="stay-content">

              <span className="destinations-kicker">
                SAROVAR HOTELS &amp; RESORTS
              </span>

              <h2 className="destinations-title">
                Stay Inspired. Stay Delightful. Stay Happy.
              </h2>

              <p className="stay-content-tilte">
                With 149 hotels across 87 destinations in India, Nepal,
                and Africa, Sarovar blends warm hospitality with modern
                comfort. Each property reflects its local charm while
                delivering consistent quality, thoughtful service, and
                well-appointed stays for business and leisure travellers alike.
              </p>

              <p className="stay-content-tilte">
                From vibrant city hubs to serene retreats, every Sarovar stay
                is designed to be welcoming, convenient, and reliably
                delightful—wherever your journey takes you.
              </p>

              <p className="stay-content-tilte">
                <em>
                  Come explore the world of convenience and comfort
                </em>
              </p>

              <div className="card-content-btn">
                <Link
                  href="/about"
                  className="explore-btn common-btn-area"
                >
                  Explore More
                </Link>
              </div>

            </div>
          </div>

          {/* Right Images */}
          <div className="stay-col-right-area">
            <div className="stay-images">

              {/* Main Image */}
              <img
                src="/assets/images/sarovar-hotels-banner.png"
                alt="Sarovar Hotel"
                className="main-img"
              />

              {/* Video Card */}
              <div className="video-card">
                <img
                  src="/assets/images/video-resorts-img.png"
                  alt="Sarovar Resort Video"
                />

                <div className="play-btn">
                  <span></span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}