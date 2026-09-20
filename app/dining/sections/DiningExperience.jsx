"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const diningExperienceData = [
  {
    id: 1,
    image: "/assets/images/chef-specials-img.png",
    title: "Chef Specials",
    description:
      "Explore curated menus designed by our talented chefs for a unique and personalised dining experience at Sarovar Hotels.",
    actionText: "Explore",
    link: "/experiences",
  },
  {
    id: 2,
    image: "/assets/images/reservations-img.png",
    title: "Reservations",
    description:
      "Book your table today and enjoy a warm, attentive service at your favourite Sarovar restaurant.",
    actionText: "Reserve",
    link: "/book-your-stay",
  },
  {
    id: 3,
    image: "/assets/images/dining-offers-img.png",
    title: "Dining Offers",
    description:
      "Enjoy exclusive deals and seasonal promotions across our restaurants and lounges. Check the latest offers today!",
    actionText: "View Offers",
    link: "/our-offer",
  },
  {
    id: 4,
    image: "/assets/images/culinary-caravan-img.png",
    title: "Private Dining & Banquets",
    description:
      "Host memorable private dinners, milestone gatherings and bespoke culinary banquets in sophisticated ambience.",
    actionText: "Inquire Now",
    link: "/meeting",
  },
  {
    id: 5,
    image: "/assets/images/ghar-mehfil-img.png",
    title: "In-Room Dining",
    description:
      "Savor an extensive selection of gourmet comfort food and refreshments delivered straight to your room 24/7.",
    actionText: "Learn More",
    link: "/experiences",
  },
  {
    id: 6,
    image: "/assets/images/food-gully-img.png",
    title: "Weekend Brunches",
    description:
      "Indulge in lavish weekend brunch buffets featuring live music, artisanal mocktails, and interactive cooking counters.",
    actionText: "View Brunches",
    link: "/experiences",
  },
];

export default function DiningExperience() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section className="dining-experience-section" id="dining-experience">
      <div className="srcn-container">
        {/* Section Heading */}
        <div className="dining-section-head">
          <span className="dining-section-kicker">CURATED FOR YOU</span>
          <h2 className="dining-section-title">Dining Experience</h2>
          <p className="dining-section-subtitle">
            Discover Sarovar's collection of food and beverage dining experiences.
          </p>
        </div>

        {/* Swiper Slider Wrapper */}
        <div className="dining-slider-container">
          <Swiper
            onSwiper={setSwiperInstance}
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4200,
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
            className="dining-swiper-slider"
          >
            {diningExperienceData.map((exp) => (
              <SwiperSlide key={exp.id}>
                <div className="dining-experience-card">
                  <div className="dining-experience-img">
                    <img src={exp.image} alt={exp.title} />
                  </div>
                  <div className="dining-experience-body">
                    <h3>{exp.title}</h3>
                    <p>{exp.description}</p>
                    <a href={exp.link} className="dining-exp-link">
                      {exp.actionText}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Left Arrow Button */}
          <button
            type="button"
            className="dining-nav-btn dining-nav-prev"
            aria-label="Previous dining experience"
            onClick={() => swiperInstance?.slidePrev()}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            className="dining-nav-btn dining-nav-next"
            aria-label="Next dining experience"
            onClick={() => swiperInstance?.slideNext()}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
