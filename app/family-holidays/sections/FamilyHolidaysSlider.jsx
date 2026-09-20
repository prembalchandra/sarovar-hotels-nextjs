"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";


const familyHolidayDestinations = [
  {
    id: 1,
    title: "Delhi NCR",
    hotels: "3 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels/delhi-ncr",
  },
  {
    id: 2,
    title: "Goa",
    hotels: "5 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels/goa",
  },
  {
    id: 3,
    title: "Jaipur",
    hotels: "4 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels/jaipur",
  },
  {
    id: 4,
    title: "Dehradun",
    hotels: "3 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels/dehradun",
  },
  {
    id: 5,
    title: "Haridwar",
    hotels: "6 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels/haridwar",
  },
];

export default function FamilyHolidaysSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="discover-friendly-sec" id="family-holidays">
      <div className="srcn-container">
        <div className="discover-wrap">
          <div className="dest-head">
            <span className="dest-eyebrow destinations-kicker">
             Family Travel Picks
            </span>
            <h2 className="dest-title destinations-title">
              Popular Family Destinations
            </h2>
          </div>

          <div className="discover-india-wrapper">

            <Swiper
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              navigation={{
                prevEl: ".discover-slider-prev",
                nextEl: ".discover-slider-next",
              }}
              breakpoints={{
                576: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                992: {
                  slidesPerView: 3,
                  spaceBetween: 24,
                },
                1200: {
                  slidesPerView: 4,
                  spaceBetween: 24,
                },
              }}
              className="discover-india-slider"
            >
              {familyHolidayDestinations.map((destination) => (
                <SwiperSlide key={destination.id}>
                  <div className="discover-india-card">

                    <Link
                      href={destination.link}
                      className="discover-india-link"
                    >
                      <div className="discover-card-image">
                        <Image
                          src={destination.image}
                          alt={destination.title}
                          width={500}
                          height={350}
                        />
                      </div>

                      <div className="discover-card-content">
                        <h3>{destination.title}</h3>

                        <div className="discover-icon">
                          <Image
                            src="/assets/images/icon/hotels-icon.png"
                            alt="Hotels"
                            width={20}
                            height={20}
                          />

                          <span>{destination.hotels}</span>
                        </div>
                      </div>
                    </Link>

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="discover-slider-navigation">
              <button
                ref={prevRef}
                type="button"
                className="discover-slider-prev wedding-nav"
                aria-label="Previous"
              >
                <span>←</span>
              </button>

              <button
                ref={nextRef}
                type="button"
                className="discover-slider-next wedding-nav"
                aria-label="Next"
              >
                <span>→</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}