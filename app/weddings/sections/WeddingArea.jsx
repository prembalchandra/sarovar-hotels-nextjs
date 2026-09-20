"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


const weddingDestinations = [
  {
    title: "Hotels in Hills",
    image:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=70",
    href: "/about",
  },
  {
    title: "Hotels in Beaches",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=70",
    href: "/weddings",
  },
  {
    title: "Hotels in Pilgrimages",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=70",
    href: "/weddings",
  },
  {
    title: "Heritage Palaces",
    image:
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=800&q=70",
    href: "/weddings",
  },
  {
    title: "Backwater Retreats",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=70",
    href: "/weddings",
  },
  {
    title: "City Hotels",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=70",
    href: "/weddings",
  },
];

export default function WeddingArea() {
  return (
    <section className="wedding-area">
      <div className="srcn-container">

        {/* =========================
            HEADING
        ========================= */}
        <div className="wedding-head destinations-head">

          <span className="wedding-eyebrow destinations-kicker">
            Begin Your Story in Our Scenic Locations
          </span>

          <h2 className="wedding-title destinations-title">
            Explore Our Wedding Destinations Across India, Nepal, and Africa
          </h2>

          <p className="wedding-subtitle destinations-text">
            Celebrate your love in royal Rajasthan, serene Jim Corbett,
            or by the beach with Sarovar Hotels.
          </p>

        </div>

        <div className="wedding-slider">

          <button
            type="button"
            className="wedding-nav wedding-nav-prev"
            aria-label="Previous destinations"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <Swiper
            modules={[Navigation]}
            className="wedding-grid"
            navigation={{
              prevEl: ".wedding-nav-prev",
              nextEl: ".wedding-nav-next",
            }}
            spaceBetween={20}
            slidesPerView={1}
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

            {weddingDestinations.map((destination) => (
              <SwiperSlide
                key={destination.title}
                className="wedding-card"
              >

                <Link
                  href={destination.href}
                  className="wedding-card-link"
                >
                  <div className="wedding-card-image">

                    <img
                      src={destination.image}
                      alt={destination.title}
                      fil
                      unoptimized
                    />

                  </div>
                  <div className="wedding-card-overlay" />
                  <div className="wedding-card-content">
                    <h3 className="wedding-card-title">
                      {destination.title}
                    </h3>
                    <span className="wedding-card-arrow">
                      →
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
          <button
            type="button"
            className="wedding-nav wedding-nav-next"
            aria-label="Next destinations"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
        <div className="wedding-card-brn-inner destination-card-brn-inner">
          <Link
            href="/weddings"
            className="sarovar-hotels-btn common-btn-area"
          >
            <span className="btn-text">
              Speak to a Wedding Expert
            </span>
            <span className="btn-arrow">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}