"use client";

import { useEffect } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const hotelExperienceData = [
  {
    id: 1,
    image: "/assets/images/travel-tips-hotel-img1.png",
    imageAlt: "Sarovar Premiere",
    icon: "/assets/images/icon/travel-icon-img.png",
    iconAlt: "Hotels",
    eyebrow: "Before You Travel",
    title: "Packing Smart for Any Trip",
    description:
      "Your ultimate packing checklist for a hassle-free vacation.",
  },
  {
    id: 2,
    image: "/assets/images/travel-tips-hotel-img2.png",
    imageAlt: "Business Hotels",
    icon: "/assets/images/icon/Comfortable-bad-icon-img.png",
    iconAlt: "Business Hotels",
    eyebrow: "During Your Stay",
    title: "Make the Most of Your Hotel Stay",
    description:
      "Simple tips to enhance comfort and enjoy a seamless experience.",
  },
  {
    id: 3,
    image: "/assets/images/travel-tips-hotel-img3.png",
    imageAlt: "Pilgrimage Hotels",
    icon: "/assets/images/icon/travel-icon-book-map.png",
    iconAlt: "Pilgrimage Hotels",
    eyebrow: "Destination Guide",
    title: "Weekend Getaways Near Delhi",
    description:
      "Explore the best weekend escapes just a few hours away.",
  },
  
];

export default function TravelTipsHotelExperience() {
  useEffect(() => {
    const swiper = new Swiper(".hotel-swiper", {
      modules: [Navigation],

      slidesPerView: 1,
      spaceBetween: 24,

      navigation: {
        prevEl: ".hotel-prev",
        nextEl: ".hotel-next",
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
      },
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <section className="hotel-sec" id="hotel-experience">
      <div className="srcn-container">
        <div className="dest-head">
          <span className="dest-eyebrow destinations-kicker">
            Find the Experience
          </span>

          <h2 className="dest-title destinations-title">
            That Inspires You
          </h2>
        </div>
        <div className="dest-slider-wrap">
          <button
            type="button"
            className="dnav dnav-prev hotel-prev"
            aria-label="Previous hotels"
          >
                <i className="fa fa-angle-left" aria-hidden="true"></i>
          </button>
          <div className="hotel-swiper swiper">
            <div className="swiper-wrapper">
              {hotelExperienceData.map((hotel) => (
                <div className="swiper-slide" key={hotel.id}>
                  <article className="hotel-card">
                    <div className="hotel-card-img">
                      <img
                        src={hotel.image}
                        alt={hotel.imageAlt}
                      />
                    </div>
                    <div className="hotel-card-body">
                      <div className="hotel-card-icon">
                        <img
                          src={hotel.icon}
                          alt={hotel.iconAlt}
                        />
                      </div>
                      <span className="sub-heading">
                        {hotel.eyebrow}
                      </span>
                      <h3 className="hotel-name">
                        {hotel.title}
                      </h3>
                      <p className="hotel-sub">
                        {hotel.description}
                      </p>

                    </div>
                  </article>

                </div>
              ))}

            </div>
          </div>
          <button
            type="button"
            className="dnav dnav-next hotel-next"
            aria-label="Next hotels"
          >
            <i className="fa fa-angle-right" aria-hidden="true"></i>
          </button>

        </div>
      </div>
    </section>
  );
}