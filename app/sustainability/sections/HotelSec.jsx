"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const sustainabilityCards = [
  {
    image: "/assets/images/sustainability-card-slider-img1.png",
    title: "Energy Efficiency",
    description:
      "Implementing LED lighting, smart energy management systems and energy-efficient infrastructure across our hotels.",
  },
  {
    image: "/assets/images/sustainability-card-slider-img2.png",
    title: "Water Conservation",
    description:
      "Rainwater harvesting, water-efficient fixtures and responsible water management practices help conserve this precious resource.",
  },
  {
    image: "/assets/images/sustainability-card-slider-img3.png",
    title: "Waste Management",
    description:
      "Implementing responsible waste management practices to reduce waste and improve recycling across our hotels.",
  },
  {
    image: "/assets/images/sustainability-card-slider-img4.png",
    title: "Reducing Single-Use Plastics",
    description:
      "Introducing eco-friendly alternatives and reducing plastic consumption across guest and operational areas.",
  },
  {
    image: "/assets/images/sustainability-card-slider-img5.png",
    title: "Sustainable Sourcing",
    description:
      "Partnering with local farmers, artisans and responsible suppliers to support regional economies.",
  },
  {
    image: "/assets/images/sustainability-card-slider-img6.png",
    title: "Green Landscapes",
    description:
      "Enhancing biodiversity through landscaped gardens, native plantations and greener hotel environments.",
  },
];

export default function HotelSec() {
  const swiperRef = useRef(null);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new Swiper(swiperRef.current, {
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

        768: {
          slidesPerView: 3,
          spaceBetween: 24,
        },

        1200: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
      },
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <section className="hotel-sec">
      <div className="srcn-container">
        <div className="dest-head">
          <span className="dest-eyebrow destinations-kicker">
            Find the Experience
          </span>

          <h2 className="dest-title destinations-title">
            That Inspires You
          </h2>
        </div>

        <div className="dest-slider-wrap">
          <button
            type="button"
            className="dnav dnav-prev hotel-prev"
            aria-label="Previous hotels"
          >
            <svg viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="hotel-swiper swiper" ref={swiperRef}>
            <div className="swiper-wrapper">
              {sustainabilityCards.map((card) => (
                <div className="swiper-slide" key={card.title}>
                  <article className="hotel-card">
                    <div className="hotel-card-img">
                      <img
                        src={card.image}
                        alt={card.title}
                      />
                    </div>

                    <div className="hotel-card-body">
                      <div className="hotel-card-icon">
                        <img
                          src="/assets/images/icon/hotels-icon.png"
                          alt="Hotels"
                         
                        />
                      </div>
                      <h3 className="hotel-name">
                        {card.title}
                      </h3>
                      <p className="hotel-sub">
                        {card.description}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="dnav dnav-next hotel-next"
            aria-label="Next hotels"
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