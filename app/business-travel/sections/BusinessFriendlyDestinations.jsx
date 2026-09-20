"use client";

import { useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const destinations = [
  {
    name: "Delhi NCR",
    hotels: "3 Hotels",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=75",
    alt: "Delhi NCR",
    link: "#",
  },
  {
    name: "Mumbai",
    hotels: "3 Hotels",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=75",
    alt: "Mumbai",
    link: "#",
  },
  {
    name: "Bengaluru",
    hotels: "3 Hotels",
    image:
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=600&q=75",
    alt: "Bengaluru",
    link: "#",
  },
  {
    name: "Hyderabad",
    hotels: "3 Hotels",
    image:
      "https://images.unsplash.com/photo-1600100397608-f827588e5db3?auto=format&fit=crop&w=600&q=75",
    alt: "Hyderabad",
    link: "#",
  },
  {
    name: "Chennai",
    hotels: "3 Hotels",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75",
    alt: "Chennai",
    link: "#",
  },
];

export default function BusinessFriendlyDestinations() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="biz-friendly-sec offers-section">
      <div className="srcn-container">

        {/* Heading */}
        <div className="dest-head">
          <span className="dest-eyebrow destinations-kicker">
            Explore
          </span>

          <h2 className="dest-title destinations-title">
            Business-Friendly Destinations
          </h2>
        </div>

        {/* Slider */}
        <div className="dest-slider-wrap">

          {/* Previous */}
          <button
            ref={prevRef}
            type="button"
            className="dnav dnav-prev dest-prev"
            aria-label="Previous destinations"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
            >
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <Swiper
            modules={[Navigation]}
            slidesPerView={1}
            spaceBetween={20}
            loop={false}
            watchOverflow={true}
            observer={true}
            observeParents={true}
            navigation={{
              prevEl: ".dest-prev",
              nextEl: ".dest-next",
            }}
            breakpoints={{
              576: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
              1200: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
            className="dest-swiper"
          >
            {destinations.map((destination, index) => (
              <SwiperSlide key={`${destination.name}-${index}`}>
                <Link
                  href={destination.link}
                  className="discover-india-link"
                >
                  <div className="discover-card-image">
                    <img
                      src={destination.image}
                      alt={destination.alt}
                      className="dest-card-image"
                    />
                  </div>

                  <span className="dest-card-overlay" />

                  <div className="discover-card-content">
                    <h3>{destination.name}</h3>

                    <div className="discover-icon">
                      <img
                        src="/assets/images/icon/hotels-icon.png"
                        alt="Hotels"
                      />

                      <span>{destination.hotels}</span>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Next */}
          <button
            ref={nextRef}
            type="button"
            className="dnav dnav-next dest-next"
            aria-label="Next destinations"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
            >
              <path
                d="M9 18l6-6-6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

        </div>
      </div>
    </section>
  );
}