"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const signatureDiningData = [
  {
    id: 1,
    title: "Food Gully",
    image: "/assets/images/food-gully-img.png",
    link: "/experiences",
  },
  {
    id: 2,
    title: "Spice Melth",
    image: "/assets/images/ghar-mehfil-img.png",
    link: "/experiences",
  },
  {
    id: 3,
    title: "Culinary Cruise",
    image: "/assets/images/culinary-caravan-img.png",
    link: "/experiences",
  },
  {
    id: 4,
    title: "Chef Specials",
    image: "/assets/images/chef-specials-img.png",
    link: "/experiences",
  },
  {
    id: 5,
    title: "The Royal Feast",
    image: "/assets/images/ghar-mehfil-img.png",
    link: "/experiences",
  },
  {
    id: 6,
    title: "Gourmet Caravan",
    image: "/assets/images/culinary-caravan-img.png",
    link: "/experiences",
  },
];

export default function SignatureDining() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section className="dining-signature-section" id="signature-dining">
      <div className="srcn-container">
        {/* Section Heading */}
        <div className="dining-section-head">
          <span className="dining-section-kicker">SIGNATURE DINING</span>
          <h2 className="dining-section-title">Our Signature Dining Experiences</h2>
          <p className="dining-section-subtitle">
            From Indian Sarovar's neighborhood dining, every Sarovar restaurant brings a unique experience, crafted for every guest.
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
            className="dining-swiper-slider"
          >
            {signatureDiningData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="dining-signature-card">
                  <div className="dining-signature-img">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="dining-signature-overlay"></div>
                  <div className="dining-signature-content">
                    <h3>{item.title}</h3>
                    <a href={item.link} className="dining-signature-btn">
                      Explore More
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
            aria-label="Previous signature dining experience"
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
            aria-label="Next signature dining experience"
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
