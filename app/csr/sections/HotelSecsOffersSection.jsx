"use client";

import { useEffect } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const csrInitiatives = [
  {
    title: "Shiksha",
    image: "/assets/images/crs-card-slider-img1.png",
    icon: "/assets/images/icon/shiksha-icon.png",
    description:
      "Supporting education, digital learning and skill development to help children and young adults build brighter futures.",
  },
  {
    title: "Swasthya",
    image: "/assets/images/crs-card-slider-img2.png",
    icon: "/assets/images/icon/water-activities-icon.png",
    description:
      "Promoting health awareness, preventive care, hygiene and community wellness through impactful healthcare initiatives.",
  },
  {
    title: "Paryavaran",
    image: "/assets/images/crs-card-slider-img3.png",
    icon: "/assets/images/icon/waste-management-icon.png",
    description:
      "Driving environmental sustainability through tree plantation, waste management, energy conservation and water stewardship.",
  },
  {
    title: "Samriddhi",
    image: "/assets/images/crs-card-slider-img4.png",
    icon: "/assets/images/icon/waste-management-icon.png",
    description:
      "Strengthening communities by promoting entrepreneurship, livelihood development and women empowerment.",
  },
];

export default function HotelSecsOffersSection() {
  useEffect(() => {
    const swiper = new Swiper(".hotel-swiper", {
      modules: [Navigation],

      slidesPerView: 1,
      spaceBetween: 20,

      navigation: {
        prevEl: ".hotel-prev",
        nextEl: ".hotel-next",
      },

      breakpoints: {
        576: {
          slidesPerView: 2,
          spaceBetween: 20,
        },

        992: {
          slidesPerView: 3,
          spaceBetween: 24,
        },

        1200: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },

      observer: true,
      observeParents: true,
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <section className="hotel-secs offers-section">
      <div className="srcn-container">
        <div className="dest-head">
          <span className="dest-eyebrow destinations-kicker">
            Our CSR Initiatives
          </span>
          <h2 className="dest-title destinations-title">
            Community Impact
          </h2>

          <p>
            Creating meaningful change through community, education and
            sustainability initiatives.
          </p>
        </div>
        <div className="dest-slider-wrap">
          <button
            className="dnav dnav-prev hotel-prev"
            type="button"
            aria-label="Previous CSR initiative"
          >
            <svg viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="hotel-swiper swiper">
            <div className="swiper-wrapper">

              {csrInitiatives.map((item) => (
                <div className="swiper-slide" key={item.title}>
                  <article className="hotel-card">
                    <div className="hotel-card-img">
                      <img
                        src={item.image}
                        alt={item.title}
                      />
                    </div>
                    <div className="hotel-card-body">
                      <div className="hotel-card-icon">
                        <img
                          src={item.icon}
                          alt={`${item.title} icon`}
                        />
                      </div>
                      <h3 className="hotel-name">
                        {item.title}
                      </h3>
                      <p className="hotel-sub">
                        {item.description}
                      </p>

                    </div>
                  </article>
                </div>
              ))}

            </div>
          </div>
          <button
            className="dnav dnav-next hotel-next"
            type="button"
            aria-label="Next CSR initiative"
          >
            <svg viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}