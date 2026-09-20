"use client";

import { useRef } from "react";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";


const destinations = [
  {
    name: "Manali",
    state: "Himachal Pradesh",
    price: "From ₹4,499 / night",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=75",
    alt: "Manali",
    link: "/weekend-getaways/manali",
  },
  {
    name: "Udaipur",
    state: "Rajasthan",
    price: "From ₹4,499 / night",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=75",
    alt: "Udaipur",
    link: "/weekend-getaways/udaipur",
  },
  {
    name: "Mussoorie",
    state: "Uttarakhand",
    price: "From ₹4,499 / night",
    image:
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=600&q=75",
    alt: "Mussoorie",
    link: "/weekend-getaways/mussoorie",
  },
  {
    name: "Lonavala",
    state: "Maharashtra",
    price: "From ₹4,499 / night",
    image:
      "https://images.unsplash.com/photo-1600100397608-f827588e5db3?auto=format&fit=crop&w=600&q=75",
    alt: "Lonavala",
    link: "/weekend-getaways/lonavala",
  },
  {
    name: "Manali",
    state: "Himachal Pradesh",
    price: "From ₹4,499 / night",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=75",
    alt: "Manali",
    link: "/weekend-getaways/manali",
  },
];

export default function WeekendGetawaysDestinations() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="biz-friendly-sec offers-section">
      <div className="srcn-container">
        <div className="dest-head">
          <span className="dest-eyebrow destinations-kicker">
            Explore
          </span>

          <h2 className="dest-title destinations-title">
            Weekend Getaway Destinations
          </h2>
        </div>

        <div className="dest-slider-wrap">
          <button
            ref={prevRef}
            className="dnav dnav-prev dest-prev"
            aria-label="Previous destinations"
            type="button"
          >
            <i className="fa fa-angle-left" aria-hidden="true"></i>
          </button>

          <Swiper
            className="weekendGetawaysslider"
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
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
                spaceBetween: 20,
              },

              1200: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
          >
            {destinations.map((destination, index) => (
              <SwiperSlide key={`${destination.name}-${index}`}>
                <Link
                  href={destination.link}
                      className="discover-india-link"
                >
                  <img
                    src={destination.image}
                    alt={destination.alt}
                   
                    className="dest-card-image"
                  />

                  <span className="dest-card-overlay"></span>
                  <div className="discover-card-content">

                    <h3>{destination.name}</h3>

                    <div className="discover-icon">
                      <img
                        src="/assets/images/icon/hotels-icon.png"
                        alt="Hotels"
                        
                      />

                      <span>{destination.state}</span>
                    </div>

                    <div className="hotel-previce">
                      {destination.price}
                    </div>

                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
          <button
            ref={nextRef}
            className="dnav dnav-next dest-next"
            aria-label="Next destinations"
            type="button"
          >
            <i className="fa fa-angle-right" aria-hidden="true"></i>
          </button>

        </div>
      </div>
    </section>
  );
}