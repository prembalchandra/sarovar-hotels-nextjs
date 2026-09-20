"use client";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const weddingBenefits = [
  {
    title: "A Night on Us",
    description:
      "Book your wedding with 150+ guests and enjoy a complimentary 1-night stay for the couple. A little rest after a lot of celebration.",
    icon: "/assets/images/icon/night-on-us-icon.png",
  },
  {
    title: "Honeymoon On Us",
    description:
      "Start your new journey with a 2-night, 3-day stay at any Sarovar Hotel in India. Applicable for weddings with 300+ guests.",
    icon: "/assets/images/icon/honeymoon-bag-icon.png",
  },
  {
    title: "Multiple Functions? More Savings!",
    description:
      "Planning a Sangeet, Mehendi, and Wedding Ceremony at the same hotel? Save 20% on customised wedding packages including venue, food, and décor.",
    icon: "/assets/images/icon/celebrate-icon.png",
  },
];

export default function WeddingBeneeitsArea() {
  return (
    <section className="wedding-beneeits-area">
      <div className="srcn-container">
        <div className="wedding-beneeits-banner">
          <div className="wedding-beneeits-heading">
            <span className="wedding-beneeits-eyebrow destinations-kicker">
              Exclusive Wedding Benefits
            </span>
            <h2 className="destinations-title">
              Book With Us for a Wedding Full of Perks
            </h2>
          </div>
          <div className="wedding-beneeits-slider-wrap">
            <Swiper
              modules={[Pagination, Autoplay]}
              className="wedding-beneeits-slider"
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
              speed={700}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              breakpoints={{
                576: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },

                768: {
                  slidesPerView: 2,
                  spaceBetween: 24,
                },

                1200: {
                  slidesPerView: 3,
                  spaceBetween: 28,
                },
              }}
            >

              {weddingBenefits.map((benefit) => (
                <SwiperSlide key={benefit.title}>
                  <div className="wedding-beneeits-card">
                    <div className="wedding-beneeits-logo">
                      <img
                        src={benefit.icon}
                        alt={benefit.title}
                                             />
                    </div>
                    <div className="wedding-beneeits-content-area">
                      <div className="wedding-beneeits-contnet">
                        <h3>
                          {benefit.title}
                        </h3>
                        <p>
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}