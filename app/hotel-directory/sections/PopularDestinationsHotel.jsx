"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const familyHolidayDestinations = [
  {
    id: 1,
    title: "Delhi NCR",
    hotels: "3 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels-in-new-delhi",
  },
  {
    id: 2,
    title: "Goa",
    hotels: "5 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels-in-goa",
  },
  {
    id: 3,
    title: "Jaipur",
    hotels: "7 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels-in-jaipur",
  },
  {
    id: 4,
    title: "Dehradun",
    hotels: "3 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels-in-dehradun",
  },
  { 
    id: 5,
    title: "Haridwar",
    hotels: "6 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels-in-haridwar",
  },
  {
    id: 6,
    title: "Shimla",
    hotels: "4 Hotels",
    image: "/assets/images/gao-card-img.png",
    link: "/hotels-in-shimla-mashobra",
  },
];

export default function PopularDestinationsHotel() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section className="discover-friendly-sec" id="family-holidays">
      <div className="srcn-container">
        <div className="discover-wrap">
          <div className="dest-head">
            <span className="dest-eyebrow destinations-kicker">
              FEATURED DESTINATIONS
            </span>
            <h2 className="dest-title destinations-title">
              Popular Destinations
            </h2>
          </div>

          <div className="discover-india-wrapper">
            {/* Swiper Slider */}
            <Swiper
              onSwiper={setSwiperInstance}
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              pagination={{
                clickable: true,
              }}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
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

            {/* Left & Right Side Navigation Buttons */}
            <button
              type="button"
              className="discover-slider-prev"
              aria-label="Previous"
              onClick={() => swiperInstance?.slidePrev()}
            >
              <i className="fa fa-angle-left"></i>
            </button>

            <button
              type="button"
              className="discover-slider-next"
              aria-label="Next"
              onClick={() => swiperInstance?.slideNext()}
            >
              <i className="fa fa-angle-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}