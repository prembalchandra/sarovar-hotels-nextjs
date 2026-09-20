"use client";

import { useRef } from "react";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const hotelCards = [
  {
    id: 1,
    image: "/assets/images/sustainability-card-slider-img1.png",
    title: "Sarovar Portico",
    location: "Kukas, Jaipur",
    description:
      "Designed with sustainability in mind, featuring energy-efficient operations and responsible hospitality.",
    tags: ["Solar Energy", "Water Conservation"],
  },
  {
    id: 2,
    image: "/assets/images/sustainability-card-slider-img2.png",
    title: "Sarovar Premiere",
    location: "Kovalam, Kerala",
    description:
      "Experience luxury alongside environmentally conscious practices and responsible tourism.",
    tags: ["Waste Management", "Plastic-Free Initiatives"],
  },
  {
    id: 3,
    image: "/assets/images/sustainability-card-slider-img3.png",
    title: "Hometel Chandigarh",
    location: "Chandigarh",
    description:
      "A smart stay committed to reducing environmental impact through efficient resource management.",
    tags: ["Energy Efficient", "Eco Amenities"],
  },
  {
    id: 4,
    image: "/assets/images/sustainability-card-slider-img4.png",
    title: "Golden Tulip Goa",
    location: "Candolim, Goa",
    description:
      "Sustainable hospitality inspired by nature, with locally sourced products and eco-conscious operations.",
    tags: ["Plastic-Free", "Sustainable Sourcing"],
  },
  {
    id: 5,
    image: "/assets/images/sustainability-card-slider-img5.png",
    title: "Radisson Blu",
    location: "New Delhi",
    description:
      "Combining premium hospitality with responsible practices focused on energy, water and waste reduction.",
    tags: ["Green Energy", "Water Saving"],
  },
  {
    id: 6,
    image: "/assets/images/sustainability-card-slider-img6.png",
    title: "Park Plaza",
    location: "Bengaluru",
    description:
      "Creating comfortable stays through thoughtful design, responsible sourcing and sustainable operations.",
    tags: ["Responsible Sourcing", "Eco Operations"],
  },
];

export default function HotelSec() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
       <section className="hotel-sec-section">
      <div className="hotel-sec-container">

        {/* =========================
            SECTION HEADING
        ========================== */}
        <div className="hotel-sec-heading">
          <span className="hotel-sec-eyebrow">
            Find the Experience
          </span>

          <h2 className="hotel-sec-title">
            That Inspires You
          </h2>
        </div>


        {/* =========================
            SLIDER AREA
        ========================== */}
        <div className="hotel-sec-slider-area">

          {/* Previous Button */}
          <button
            ref={prevRef}
            type="button"
            className="hotel-sec-nav hotel-sec-prev"
            aria-label="Previous hotels"
          >
            <i
              className="fa fa-angle-left"
              aria-hidden="true"
            />
          </button>


          {/* =========================
              SWIPER
          ========================== */}
          <Swiper
            className="hotel-sec-swiper"
            modules={[Navigation, Pagination]}
            loop={true}
            speed={650}
            slidesPerView={1}
            spaceBetween={15}

            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}

            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}

            pagination={{
              el: ".hotel-sec-pagination",
              clickable: true,
            }}

            breakpoints={{
              576: {
                slidesPerView: 2,
                spaceBetween: 15,
              },

              768: {
                slidesPerView: 3,
                spaceBetween: 18,
              },

              1200: {
                slidesPerView: 4,
                spaceBetween: 18,
              },
            }}
          >

            {hotelCards.map((hotel) => (
              <SwiperSlide key={hotel.id}>

                <article className="hotel-sec-card">

                  {/* =========================
                      IMAGE
                  ========================== */}
                  <div className="hotel-sec-card-image">

                    <Image
                      src={hotel.image}
                      alt={hotel.title}
                      width={600}
                      height={350}
                      sizes="(max-width: 575px) 100vw,
                             (max-width: 767px) 50vw,
                             (max-width: 1199px) 33vw,
                             25vw"
                    />

                  </div>


                  {/* =========================
                      CONTENT
                  ========================== */}
                  <div className="hotel-sec-card-content">

                    {/* Hotel Name */}
                    <h3 className="hotel-sec-card-title">
                      {hotel.title}
                    </h3>


                    {/* Location */}
                    <div className="hotel-sec-card-location">

                      <i
                        className="fa fa-map-marker"
                        aria-hidden="true"
                      />

                      <span>
                        {hotel.location}
                      </span>

                    </div>


                    {/* Description */}
                    <p className="hotel-sec-card-description">
                      {hotel.description}
                    </p>


                    {/* Tags */}
                    <div className="hotel-sec-card-tags">

                      {hotel.tags.map((tag) => (
                        <span
                          className="hotel-sec-card-tag"
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}

                    </div>


                    {/* View Hotel */}
                    <a
                      href="#"
                      className="hotel-sec-card-button"
                    >
                      <span>
                        VIEW HOTEL
                      </span>

                      <i
                        className="fa fa-external-link"
                        aria-hidden="true"
                      />

                    </a>

                  </div>

                </article>

              </SwiperSlide>
            ))}

          </Swiper>


          {/* Next Button */}
          <button
            ref={nextRef}
            type="button"
            className="hotel-sec-nav hotel-sec-next"
            aria-label="Next hotels"
          >
            <i
              className="fa fa-angle-right"
              aria-hidden="true"
            />
          </button>

        </div>


        {/* =========================
            PAGINATION
        ========================== */}
        <div className="hotel-sec-pagination" />

      </div>
    </section>
    );
}