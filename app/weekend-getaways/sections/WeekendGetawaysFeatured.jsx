"use client";

import { useEffect } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";

import "swiper/css";

const upcomingHotels = [
  {
    id: 1,
    image: "/assets/images/energetic-indian-hotel-entrance.png",
    imageAlt: "Sarovar Premiere Goa",
    name: "Sarovar Premiere Goa",
    location: "Calangute, Goa",
    price:"4,500",

    amenities: [
      {
        image: "/assets/images/icon/wifi-icon-img.png",
        alt: "Luxury",
      },
      {
        image: "/assets/images/icon/swimming-pool-icon-img.png",
        alt: "Water",
      },
      {
        image: "/assets/images/icon/cutlery0-icon-img.png",
        alt: "Restaurant",
      },
      {
        image: "/assets/images/icon/people-img2.png",
        alt: "Spa",
      },
      {
        image: "/assets/images/icon/massage-icon-img.png",
        alt: "Gym",
      },
    ],

    more: "+3 More",
  },

  {
    id: 2,
    image: "/assets/images/sarovar-premiere-rishikesh.png",
    imageAlt: "Golden Tulip Mussoorie",
    name: "Golden Tulip Mussoorie",
    location: "Mussoorie, Uttarakhand",
    price:"6,500",
    amenities: [
     {
        image: "/assets/images/icon/wifi-icon-img.png",
        alt: "Luxury",
      },
      {
        image: "/assets/images/icon/swimming-pool-icon-img.png",
        alt: "Water",
      },
      {
        image: "/assets/images/icon/cutlery0-icon-img.png",
        alt: "Restaurant",
      },
      {
        image: "/assets/images/icon/people-img2.png",
        alt: "Spa",
      },
      {
        image: "/assets/images/icon/massage-icon-img.png",
        alt: "Gym",
      },
    ],

    more: "+4 More",
  },

  {
    id: 3,
    image: "/assets/images/brands-modern-hotel.png",
    imageAlt: "Sarovar Portico Jaipur",
    name: "Sarovar Portico Jaipur",
    location: "Jaipur, Rajasthan",
    price:"5,500",


    amenities: [
       {
        image: "/assets/images/icon/wifi-icon-img.png",
        alt: "Luxury",
      },
      {
        image: "/assets/images/icon/swimming-pool-icon-img.png",
        alt: "Water",
      },
      {
        image: "/assets/images/icon/cutlery0-icon-img.png",
        alt: "Restaurant",
      },
      {
        image: "/assets/images/icon/people-img2.png",
        alt: "Spa",
      },
      {
        image: "/assets/images/icon/massage-icon-img.png",
        alt: "Gym",
      },
    ],

    more: "+3 More",
  },

  {
    id: 4,
    image: "/assets/images/sarovar-hotels236.png",
    imageAlt: "Golden Tulip Udaipur",
    name: "Golden Tulip Udaipur",
    location: "Udaipur, Rajasthan",
    price:"4,700",

    amenities: [
   {
        image: "/assets/images/icon/wifi-icon-img.png",
        alt: "Luxury",
      },
      {
        image: "/assets/images/icon/swimming-pool-icon-img.png",
        alt: "Water",
      },
      {
        image: "/assets/images/icon/cutlery0-icon-img.png",
        alt: "Restaurant",
      },
      {
        image: "/assets/images/icon/people-img2.png",
        alt: "Spa",
      },
      {
        image: "/assets/images/icon/massage-icon-img.png",
        alt: "Gym",
      },
    ],

    more: "+5 More",
  },
];

export default function WeekendGetawaysFeatured() {
  useEffect(() => {
    const swiper = new Swiper(".weekend-getaways-featured-swiper", {
      modules: [Navigation],

      slidesPerView: 1,
      spaceBetween: 20,

      navigation: {
        prevEl: ".upcoming-hotels-prev",
        nextEl: ".upcoming-hotels-next",
      },

      breakpoints: {
        576: {
          slidesPerView: 1.5,
          spaceBetween: 20,
        },

        768: {
          slidesPerView: 2,
          spaceBetween: 24,
        },

        992: {
          slidesPerView: 3,
          spaceBetween: 24,
        },

        1200: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <section
      className="upcoming-hotels-section "
      id="upcoming-hotels"
    >
      <div className="srcn-container">

        {/* Section Heading */}
        <div className="destinations-head">
          <span className="destinations-kicker">
            Hotels Opening Soon
          </span>

          <h2 className="destinations-title">
            Coming Soon to New Destinations
          </h2>

          <p className="destinations-text">
            Plan ahead for our newest stays opening soon across
            leading leisure and business destinations.
          </p>
        </div>

        {/* Slider Wrapper */}
        <div className="upcoming-hotels-slider-wrap">

          {/* Previous Button */}
          <button
            type="button"
            className="dnav dnav-prev upcoming-hotels-prev"
            aria-label="Previous upcoming hotels"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Swiper */}
          <div className="weekend-getaways-featured-swiper swiper">
            <div className="swiper-wrapper">

              {upcomingHotels.map((hotel) => (
                <div
                  className="swiper-slide"
                  key={hotel.id}
                >
                  <article className="upcoming-hotel-card">
                    <div className="upcoming-hotel-image">
                      <img
                        src={hotel.image}
                        alt={hotel.imageAlt}
                      />

                     
                    </div>
                    <div className="upcoming-hotel-body">
                      <h3>{hotel.name}</h3>
                      <div className="upcoming-hotel-meta">

                        <span>
                          <i
                            className="fa-solid fa-location-dot"
                            aria-hidden="true"
                          />
                          {hotel.location}
                        </span>
                      </div>

                      <div className="upcoming-hotel-divider" />
                     
                      <div className="upcoming-hotel-amenities">

                        {hotel.amenities.map(
                          (amenity, index) => (
                            <span
                              key={`${hotel.id}-amenity-${index}`}
                            >
                              <img
                                src={amenity.image}
                                alt={amenity.alt}
                              />
                            </span>
                          )
                        )}

                        <span className="upcoming-hotel-more">
                          {hotel.more}
                        </span>

                      </div>
                      <div className="sarovar-hotels-booking-btn">
                        <div className="hotle-price-box">
                            <h5 className="hotle-price">
                                ₹{hotel.price}
                            </h5>
                            <span>/night</span>
                        </div>
                        <a
                          href="#"
                          className="upcoming-hotel-btn common-btn-area"
                        >
                        View hotel
                        </a>
                      </div>

                    </div>
                  </article>
                </div>
              ))}

            </div>
          </div>
          <button
            type="button"
            className="dnav dnav-next upcoming-hotels-next"
            aria-label="Next upcoming hotels"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

        </div>
      </div>
    </section>
  );
}