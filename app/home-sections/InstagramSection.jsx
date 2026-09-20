"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const instaImages = [
  "/assets/images/sarovar-hotels23.png",
  "/assets/images/sarovar-hotels231.png",
  "/assets/images/sarovar-hotels232.png",
  "/assets/images/sarovar-hotels234.png",
  "/assets/images/sarovar-hotels235.png",
  "/assets/images/sarovar-hotels236.png",
];

export default function InstagramSection() {
  return (
    <section
      className="instagram-section"
      style={{
        backgroundImage:
          "url('/assets/images/Delhi_outline_banner.png')",
        backgroundSize: "contain",
        backgroundPosition: "bottom center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="instagram-container">
        <div className="heading">
          <span className="destinations-kicker">INSTAGRAM</span>

          <h2 className="destinations-title">
            @Sarovar Hotels
          </h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          loop={true}
          speed={800}
          spaceBetween={15}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 2,
            },
            576: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 5,
            },
          }}
          className="instagramSlider"
        >
          {instaImages.map((img, idx) => (
            <SwiperSlide key={idx}>
              <div className="insta-card">
                <img
                  src={img}
                  alt={`Instagram feed ${idx + 1}`}
                />

                <div className="overlay">
                  <i className="fab fa-instagram"></i>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}