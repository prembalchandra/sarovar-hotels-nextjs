"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const weekendMoods = [
  {
    title: "Romantic Getaways",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=75",
    alt: "Romantic Getaways",
    link: "/weekend-getaways/romantic",
  },
  {
    title: "Family Holidays",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=75",
    alt: "Family Holidays",
    link: "/weekend-getaways/family",
  },
  {
    title: "Nature Retreats",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=75",
    alt: "Nature Retreats",
    link: "/weekend-getaways/nature",
  },
  {
    title: "Romantic Getaways",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=75",
    alt: "Romantic Getaways",
    link: "/weekend-getaways/romantic",
  },
  {
    title: "Family Holidays",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=75",
    alt: "Family Holidays",
    link: "/weekend-getaways/family",
  },
  {
    title: "Nature Retreats",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=75",
    alt: "Nature Retreats",
    link: "/weekend-getaways/nature",
  },
];

export default function WeekendMoods() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="weekend-moods-section offers-section">
      <div className="srcn-container">
        <div className="weekend-moods-heading dest-head">
          <span className="weekend-moods-eyebrow destinations-kicker">
            Weekend Escapes
          </span>

          <h2 className="weekend-moods-title destinations-title">
            For Every Mood
          </h2>
        </div>
        <div className="weekend-moods-slider-wrap">

          <button
            ref={prevRef}
            className="weekend-moods-nav weekend-moods-prev"
            aria-label="Previous weekend escapes"
            type="button"
          >
            <i className="fa fa-angle-left" aria-hidden="true"></i>
          </button>

          <Swiper
            className="weekend-moods-swiper"
            modules={[Navigation]}
            loop={true}
            spaceBetween={20}
            slidesPerView={1}
            navigation={{
              prevEl: ".weekend-moods-prev",
              nextEl: ".weekend-moods-next",
            }}
            breakpoints={{
              576: {
                slidesPerView: 2,
                spaceBetween: 20,
              },

              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },

              1200: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
          >
            {weekendMoods.map((mood, index) => (
              <SwiperSlide key={`${mood.title}-${index}`}>
                <Link
                  href={mood.link}
                  className="weekend-mood-card"
                >
                  <Image
                    src={mood.image}
                    alt={mood.alt}
                    width={600}
                    height={700}
                    className="weekend-mood-image"
                  />

                  <span className="weekend-mood-overlay"></span>

                  <div className="weekend-mood-content">
                    <h3>{mood.title}</h3>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
          <button
            ref={nextRef}
            className="weekend-moods-nav weekend-moods-next"
            aria-label="Next weekend escapes"
            type="button"
          >
            <i className="fa fa-angle-right" aria-hidden="true"></i>
          </button>

        </div>
      </div>
    </section>
  );
}