"use client";

import { useEffect } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";

import "swiper/css";

const latestHotels = [
  {
    id: 1,
    image: "/assets/images/new-upcoming-hotels-img.png",
    imageAlt: "Sarovar Premiere Opens in Srinagar",
    category: "New",
    name: "Sarovar Premiere Srinagar",
    location: "Srinagar, Jammu & Kashmir",
    description:
      "Experience elegant stays, local cuisine and breathtaking mountain views in Kashmir.",
    link: "#",
  },
  {
    id: 2,
    image: "/assets/images/new-upcoming-hotels-img2.png",
    imageAlt: "Sarovar Premiere Opens in Srinagar",
    category: "New",
    name: "Sarovar Premiere Srinagar",
    location: "Srinagar, Jammu & Kashmir",
    description:
      "Experience elegant stays, local cuisine and breathtaking mountain views in Kashmir.",
    link: "#",
  },
  {
    id: 3,
    image: "/assets/images/new-upcoming-hotels-img3.png",
    imageAlt: "Sarovar Premiere Opens in Srinagar",
    category: "New",
    name: "Sarovar Premiere Srinagar",
    location: "Srinagar, Jammu & Kashmir",
    description:
      "Experience elegant stays, local cuisine and breathtaking mountain views in Kashmir.",
    link: "#",
  },
  {
    id: 4,
    image: "/assets/images/media-press-releases1.png",
    imageAlt: "Sarovar Premiere Opens in Srinagar",
    category: "New",
    name: "Sarovar Premiere Srinagar",
    location: "Srinagar, Jammu & Kashmir",
    description:
      "Experience elegant stays, local cuisine and breathtaking mountain views in Kashmir.",
    link: "#",
  },
  {
    id: 5,
    image: "/assets/images/new-upcoming-hotels-img.png",
    imageAlt: "Sarovar Premiere Opens in Srinagar",
    category: "New",
    name: "Sarovar Premiere Srinagar",
    location: "Srinagar, Jammu & Kashmir",
    description:
      "Experience elegant stays, local cuisine and breathtaking mountain views in Kashmir.",
    link: "#",
  },
];

export default function LatestHotels() {
  useEffect(() => {
    const swiper = new Swiper(".latest-hotels-swiper", {
      modules: [Navigation],

      slidesPerView: 1,
      spaceBetween: 20,

      navigation: {
        prevEl: ".latest-hotels-prev",
        nextEl: ".latest-hotels-next",
      },

      breakpoints: {
        576: {
          slidesPerView: 1,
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
      className="announcements-section offers-section"
      id="latest-hotels"
    >
      <div className="srcn-container">
        <div className="destinations-head">
          <span className="destinations-kicker">
            Newly Opened Hotels
          </span>

          <h2 className="destinations-title">
            Stay at Our Latest Destinations
          </h2>

          <p className="destinations-text">
            Discover the newest additions to the Sarovar family, where
            contemporary comfort meets trusted hospitality.
          </p>
        </div>
        <div className="dest-slider-wrap">
          <button
            type="button"
            className="dnav dnav-prev latest-hotels-prev"
            aria-label="Previous hotels"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="hotel-swiper swiper latest-hotels-swiper">
            <div className="swiper-wrapper">

              {latestHotels.map((hotel) => (
                <div
                  className="swiper-slide"
                  key={hotel.id}
                >
                  <article className="blog-card announcement-card">
                    <div className="blog-card-img">
                      <img
                        src={hotel.image}
                        alt={hotel.imageAlt}
                      />

                      <span className="media-category-name">
                        {hotel.category}
                      </span>
                    </div>
                    <div className="blog-card-body">

                      <h3 className="blog-name">
                        {hotel.name}
                      </h3>

                      <div className="media-update-date">
                        <i
                          className="fa-regular fa-calendar"
                          aria-hidden="true"
                        />
                        <span>{hotel.location}</span>
                      </div>

                      <p className="blog-sub">
                        {hotel.description}
                      </p>

                      <div className="blog-actions">
                        <a
                          href={hotel.link}
                          className="common-btn-area"
                        >
                          EXPLORE HOTEL

                          <span className="arrow-btn">
                            <i
                              className="fa fa-arrow-up"
                              aria-hidden="true"
                            />
                          </span>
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
            className="dnav dnav-next latest-hotels-next"
            aria-label="Next hotels"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

        </div>
      </div>
    </section>
  );
}