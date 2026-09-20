"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const sectorsData = [
  {
    id: 1,
    title: "Corporate Organisations",
    description:
      "Business travel, executive stays and employee accommodation.",
    image: "/assets/images/croporate-img.png",
  },
  {
    id: 2,
    title: "Government & PSUs",
    description:
      "Reliable accommodation for officials, conferences and official travel.",
    image: "/assets/images/covernment-img.png",
  },
  {
    id: 3,
    title: "Educational Institutions",
    description:
      "Faculty accommodation, student groups, training programmes and academic events.",
    image: "/assets/images/education-img.png",
  },
  {
    id: 4,
    title: "Healthcare Organisations",
    description:
      "Comfortable stays for doctors, visiting specialists, patient families and medical conferences.",
    image: "/assets/images/healthcare-img.png",
  },
  {
    id: 5,
    title: "Airlines & Crew",
    description:
      "Efficient accommodation solutions for airline crews and transit passengers.",
    image: "/assets/images/airline-crew-img.png",
  },
  {
    id: 6,
    title: "Sports Teams",
    description:
      "Comfortable stays for athletes, coaching staff and tournament officials.",
    image: "/assets/images/sports-teams-img.png",
  },
];

export default function InstitutionalhospitalitySectorsSlider() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section className="inst-sectors-section">
      <div className="srcn-container">
        <div className="inst-sectors-head">
          <span className="destinations-kicker inst-sectors-kicker">
            WHO WE SERVE
          </span>
          <h2 className="destinations-title inst-sectors-title">
            Tailored Hospitality for Every Sector
          </h2>
        </div>

        <div className="inst-sectors-slider-wrap">
          <button
            type="button"
            className="inst-slider-btn inst-slider-prev"
            aria-label="Previous slide"
            onClick={() => swiperInstance?.slidePrev()}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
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
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.8,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2.3,
                spaceBetween: 22,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="inst-sectors-swiper"
          >
            {sectorsData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="inst-sector-card">
                  <div className="inst-sector-media">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="inst-sector-img"
                    />
                  </div>

                  <div className="inst-sector-body">
                    <h3 className="inst-sector-card-title discover-wraper-card__name">{item.title}</h3>
                    <p className="inst-sector-card-desc discover-wraper-card__desc">{item.description}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <button
            type="button"
            className="inst-slider-btn inst-slider-next"
            aria-label="Next slide"
            onClick={() => swiperInstance?.slideNext()}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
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
