"use client";

import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const galleryImages = [
  {
    id: 1,
    image: "/assets/images/hotels-in-hills.png",
    alt: "Hotels in Hills",
  },
  {
    id: 2,
    image: "/assets/images/hotels-in-hills.png",
    alt: "Hotels in Hills",
  },
  {
    id: 3,
    image: "/assets/images/hotels-in-beaches.png",
    alt: "Hotels in Beaches",
  },
  {
    id: 4,
    image: "/assets/images/hotels-in-pilgrimages.png",
    alt: "Hotels in Pilgrimages",
  },
  {
    id: 5,
    image: "/assets/images/weekend-getaway-hotels.png",
    alt: "Weekend Getaway Hotels",
  },
  {
    id: 6,
    image: "/assets/images/wedding-hotels.png",
    alt: "Wedding Hotels",
  },
];

export default function HotelImageGallery() {
  const swiperRef = useRef(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const openGallery = (index) => {
    setActiveIndex(index);
    setIsPopupOpen(true);
  };

  const closeGallery = () => {
    setIsPopupOpen(false);
  };
  useEffect(() => {
    if (!isPopupOpen) return;

    const swiper = new Swiper(".gallery-popup-swiper", {
      modules: [Navigation, Pagination],

      slidesPerView: 1,
      spaceBetween: 20,

      loop: galleryImages.length > 1,

      speed: 500,

      navigation: {
        prevEl: ".gallery-popup-prev",
        nextEl: ".gallery-popup-next",
      },

      pagination: {
        el: ".gallery-popup-pagination",
        clickable: true,
      },

      keyboard: {
        enabled: true,
      },

      observer: true,
      observeParents: true,
    });

    swiperRef.current = swiper;
    setTimeout(() => {
      if (swiperRef.current) {
        swiperRef.current.slideToLoop(activeIndex, 0);
      }
    }, 50);

    return () => {
      if (swiperRef.current) {
        swiperRef.current.destroy(true, true);
        swiperRef.current = null;
      }
    };
  }, [isPopupOpen, activeIndex]);

  /* --------------------------------
     Escape Key + Body Scroll
  -------------------------------- */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.key === "Escape" &&
        isPopupOpen
      ) {
        closeGallery();
      }
    };

    if (isPopupOpen) {
      document.addEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow = "";
    };
  }, [isPopupOpen]);

  return (
    <section
      className="destinations-area"
      id="hotel-image-gallery"
    >
      <div className="srcn-container">
        <div className="destinations-head">
          <span className="destinations-kicker">
            Image Gallery
          </span>
          <h2 className="destinations-title">
            Glimpse of Our New Hotels
          </h2>
        </div>

        <div className="image-gallery-grid">

          {galleryImages.map((item, index) => (
            <article
              className="image-gallery-card"
              key={item.id}
              onClick={() => openGallery(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" ||
                  event.key === " "
                ) {
                  event.preventDefault();
                  openGallery(index);
                }
              }}
            >
              <div className="image-gallery-card-link">

                <div className="image-gallery-card-image">

                  <img
                    src={item.image}
                    alt={item.alt}
                  />

                </div>

              </div>
            </article>
          ))}

        </div>
        {isPopupOpen && (
          <div
            className="gallery-popup active"
            id="galleryPopup"
            aria-hidden="false"
            onClick={(event) => {
              if (
                event.target ===
                event.currentTarget
              ) {
                closeGallery();
              }
            }}
          >

            <div
              className="gallery-popup-content"
              role="dialog"
              aria-modal="true"
              aria-label="Image gallery slider"
            >
              <button
                className="gallery-popup-close"
                id="galleryPopupClose"
                type="button"
                aria-label="Close gallery"
                onClick={closeGallery}
              >
                &times;
              </button>
              <div className="swiper gallery-popup-swiper">
                <div className="swiper-wrapper">
                  {galleryImages.map((item) => (
                    <div
                      className="swiper-slide"
                      key={item.id}
                    >
                      <div className="gallery-popup-image">
                        <img
                          src={item.image}
                          alt={item.alt}
                        />

                      </div>

                    </div>
                  ))}
                </div>
                <button
                  className="gallery-popup-nav gallery-popup-prev"
                  type="button"
                  aria-label="Previous image"
                >
                  <i className="fa-solid fa-chevron-left" />
                </button>

                {/* NEXT */}
                <button
                  className="gallery-popup-nav gallery-popup-next"
                  type="button"
                  aria-label="Next image"
                >
                  <i className="fa-solid fa-chevron-right" />
                </button>

                {/* PAGINATION */}
                <div className="gallery-popup-pagination" />

              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}