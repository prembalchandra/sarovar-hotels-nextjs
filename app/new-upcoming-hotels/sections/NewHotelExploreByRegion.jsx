"use client";

import { useEffect } from "react";
import Link from "next/link";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";

import "swiper/css";

const regionsData = [
  {
    id: 1,
    title: "North India",
    image:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=70",
    alt: "Hotels in Hills",
    link: "/about",
  },
  {
    id: 2,
    title: "South India",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=70",
    alt: "Hotels in Beaches",
    link: "/services",
  },
  {
    id: 3,
    title: "West India",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=70",
    alt: "Hotels in Pilgrimages",
    link: "/contact",
  },
  {
    id: 4,
    title: "East India",
    image:
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=800&q=70",
    alt: "Heritage Palaces",
    link: "#",
  },
];

export default function ExploreByRegion() {
  useEffect(() => {
    const swiper = new Swiper(".wedding-grid", {
      modules: [Navigation],

      slidesPerView: 1,
      spaceBetween: 20,

      navigation: {
        prevEl: ".wedding-nav-prev",
        nextEl: ".wedding-nav-next",
      },

      breakpoints: {
        576: {
          slidesPerView: 1,
          spaceBetween: 20,
        },

        768: {
          slidesPerView: 2,
          spaceBetween: 24,
        },

        992: {
          slidesPerView: 3,
          spaceBetween: 24,
        },

        1200: {
          slidesPerView: 4,
          spaceBetween: 24,
        },
      },
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <section className="wedding-area" id="explore-by-region">
      <div className="srcn-container">
        <div className="wedding-head destinations-head">
          <span className="wedding-eyebrow destinations-kicker">
            Explore by Region
          </span>

          <h2 className="wedding-title destinations-title">
            Find New Hotels Across India
          </h2>
        </div>
        <div className="wedding-slider">
          <button
            type="button"
            className="wedding-nav wedding-nav-prev"
            aria-label="Previous destinations"
          >
                 <i className="fa-solid fa-chevron-left" />
          </button>
          <div className="wedding-grid swiper">
            <div className="swiper-wrapper">

              {regionsData.map((region) => (
                <div
                  className="swiper-slide wedding-card"
                  key={region.id}
                >
                  <Link
                    href={region.link}
                    className="wedding-card-link"
                  >
                    <div className="wedding-card-image">
                      <img
                        src={region.image}
                        alt={region.alt}
                      />
                    </div>

                    <div className="wedding-card-overlay" />

                    <div className="wedding-card-content">
                      <h3 className="wedding-card-title">
                        {region.title}
                      </h3>
                    </div>
                  </Link>
                </div>
              ))}

            </div>
          </div>
          <button
            type="button"
            className="wedding-nav wedding-nav-next"
            aria-label="Next destinations"
          >
             <i className="fa-solid fa-chevron-right" />
          </button>

        </div>
      </div>
    </section>
  );
}