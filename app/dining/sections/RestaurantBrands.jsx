"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const restaurantBrands = [
  {
    id: 1,
    name: "Delicious",
    logo: "/assets/images/logo/delicious-logo.png",
    description:
      "Your go-to destination for a delicious variety of cuisines under one roof.",
    tags: ["Global Cuisine", "All-Day Dining"],
  },
  {
    id: 2,
    name: "GoodFood",
    logo: "/assets/images/logo/good-food-logo.png",
    description:
      "A celebration of authentic Indian flavours, cherished recipes and culinary traditions.",
    tags: ["Global Cuisine", "All-Day Dining"],
  },
  {
    id: 3,
    name: "The Pavilion",
    logo: "/assets/images/logo/pavilion-logo.png",
    description:
      "A gourmet journey through India's diverse regions, flavours and culinary traditions.",
    tags: ["Global Cuisine", "All-Day Dining"],
  },
  {
    id: 4,
    name: "Delicious Express",
    logo: "/assets/images/logo/delicious-logo.png",
    description:
      "Wholesome flavors and all-day dining excellence crafted to please every discerning palate.",
    tags: ["Global Cuisine", "All-Day Dining"],
  },
  {
    id: 5,
    name: "GoodFood Heritage",
    logo: "/assets/images/logo/good-food-logo.png",
    description:
      "Handcrafted delicacies honoring regional recipes, aromatic spices and culinary artistry.",
    tags: ["Global Cuisine", "All-Day Dining"],
  },
  {
    id: 6,
    name: "The Pavilion Grill",
    logo: "/assets/images/logo/pavilion-logo.png",
    description:
      "An upscale culinary haven bringing contemporary flair to classic gourmet experiences.",
    tags: ["Global Cuisine", "All-Day Dining"],
  },
];

export default function RestaurantBrands() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section className="dining-brands-section" id="restaurant-brands">
      {/* Subtle topographic contour pattern background matching design */}
      <svg
        className="dining-brands-bg-pattern"
        viewBox="0 0 1440 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-100 70 C 250 20, 600 130, 1050 50 C 1260 10, 1460 90, 1560 70"
          stroke="rgba(0,0,0,0.035)"
          strokeWidth="1.2"
        />
        <path
          d="M-100 140 C 300 70, 720 200, 1180 110 C 1340 75, 1490 150, 1560 140"
          stroke="rgba(0,0,0,0.035)"
          strokeWidth="1.2"
        />
        <path
          d="M-100 220 C 280 150, 680 270, 1120 180 C 1300 145, 1480 230, 1560 220"
          stroke="rgba(0,0,0,0.035)"
          strokeWidth="1.2"
        />
        <path
          d="M-100 310 C 320 240, 750 360, 1220 270 C 1370 235, 1510 310, 1560 300"
          stroke="rgba(0,0,0,0.035)"
          strokeWidth="1.2"
        />
        <path
          d="M-100 400 C 290 330, 710 450, 1160 370 C 1330 335, 1490 410, 1560 400"
          stroke="rgba(0,0,0,0.035)"
          strokeWidth="1.2"
        />
        <path
          d="M-100 490 C 340 420, 780 540, 1240 460 C 1390 425, 1520 500, 1560 490"
          stroke="rgba(0,0,0,0.035)"
          strokeWidth="1.2"
        />
      </svg>

      <div className="srcn-container">
        {/* Header matching the user's design */}
        <div className="dining-section-head">
          <span className="dining-section-kicker">DISCOVER</span>
          <h2 className="dining-section-title">Our Restaurant Brands</h2>
          <p className="dining-section-subtitle">
            700+ restaurants. Endless culinary experiences.
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="dining-slider-container">
          <Swiper
            onSwiper={setSwiperInstance}
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4000,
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
                spaceBetween: 26,
              },
            }}
            className="dining-swiper-slider"
          >
            {restaurantBrands.map((brand) => (
              <SwiperSlide key={brand.id}>
                <div className="dining-brand-card">
                  <div className="dining-brand-logo">
                    <img src={brand.logo} alt={brand.name} />
                  </div>
                  <p className="dining-brand-desc">{brand.description}</p>
                  <div className="dining-brand-tags">
                    {brand.tags.map((tag, idx) => (
                      <span className="dining-brand-tag" key={idx}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Left Arrow Button */}
          <button
            type="button"
            className="dining-nav-btn dining-nav-prev"
            aria-label="Previous Restaurant Brand"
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
            aria-label="Next Restaurant Brand"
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
