"use client";

import { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const waysToEarnData = [
  {
    id: 1,
    title: "Hotel Stays",
    description:
      "Earn reward points on every eligible stay across participating Sarovar Hotels & Resorts.",
    image: "/assets/images/earn-hotel-img.png",
    icon: "/assets/images/icon/bed-icon-img.png",
    link: "/hotel-directory",
  },
  {
    id: 2,
    title: "Dining Experiences",
    description:
      "Enjoy exceptional cuisine while earning points at participating Sarovar restaurants.",
    image: "/assets/images/earn-hotel-img2.png",
    icon: "/assets/images/icon/dining-rewards-icon-img.png",
    link: "/dining",
  },
  {
    id: 3,
    title: "Meetings & Events",
    description:
      "Host corporate meetings, conferences and celebrations while earning rewards on eligible bookings.",
    image: "/assets/images/earn-hotel-meetting.png",
    icon: "/assets/images/icon/celebrate-icon.png",
    link: "/weddings",
  },
  {
    id: 4,
    title: "Spa & Wellness",
    description:
      "Rejuvenate your senses and earn points on holistic therapies, wellness packages and treatments.",
    image: "/assets/images/redeem-spa.png",
    icon: "/assets/images/icon/massage-icon-img.png",
    link: "/experiences",
  },
  {
    id: 5,
    title: "Special Celebrations",
    description:
      "Make milestone occasions, parties and destination events memorable while multiplying points.",
    image: "/assets/images/earn-celebrate-img.png",
    icon: "/assets/images/icon/wedding-arch-icon.png",
    link: "/weddings",
  },
];

export default function RewardsEarnWaysSlider() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section className="rewards-earn-ways-section">
      <div className="srcn-container">
        {/* Section Heading */}
        <div className="rewards-earn-head">
          <span className="rewards-earn-kicker">EARN POINTS YOUR WAY</span>
          <h2 className="rewards-earn-title">More Ways to Earn</h2>
          <p className="rewards-earn-subtitle">
            Earn valuable reward points with every eligible stay and booking.
          </p>
        </div>

        {/* Slider Container */}
        <div className="rewards-earn-slider-wrap">
          {/* Swiper Slider */}
          <Swiper
            onSwiper={setSwiperInstance}
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 22,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="rewards-earn-slider"
          >
            {waysToEarnData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="rewards-way-card">
                  {/* Card Top Image */}
                  <div className="rewards-way-img-wrap">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="rewards-way-img"
                    />
                  </div>

                  {/* Circular Floating Badge Icon */}
                  <div className="rewards-way-icon-badge">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="rewards-way-badge-icon"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="rewards-way-body">
                    <h3 className="rewards-way-name">{item.title}</h3>
                    <p className="rewards-way-desc">{item.description}</p>
                    <Link href={item.link} className="rewards-way-btn">
                      <span>EXPLORE NOW</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Left Arrow Button */}
          <button
            type="button"
            className="rewards-earn-nav-btn rewards-earn-nav-prev"
            aria-label="Previous slide"
            onClick={() => swiperInstance?.slidePrev()}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            className="rewards-earn-nav-btn rewards-earn-nav-next"
            aria-label="Next slide"
            onClick={() => swiperInstance?.slideNext()}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
