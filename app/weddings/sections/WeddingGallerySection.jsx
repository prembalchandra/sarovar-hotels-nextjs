"use client";

import { useState } from "react";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, Keyboard } from "swiper/modules";


const galleryImages = [
  "/assets/images/wedding-gallery-img1.png",
  "/assets/images/wedding-gallery-img2.png",
  "/assets/images/wedding-gallery-img3.png",
  "/assets/images/wedding-gallery-img4.png",
  "/assets/images/wedding-gallery-img5.png",
  "/assets/images/wedding-gallery-img6.png",
];

export default function WeddingGallerySection() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openGallery = (index) => {
    setActiveIndex(index);
    setIsPopupOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeGallery = () => {
    setIsPopupOpen(false);
    document.body.style.overflow = "";
  };

  return (
    <>
      <section className="wedding-gallery-section">
        <div className="srcn-container">
          <div className="wedding-gallery-head">
            <span className="wedding-eyebrow destinations-kicker">
              Our Weddings
            </span>

            <h2 className="wedding-title destinations-title">
              Moments That Last Forever
            </h2>

            <p className="wedding-subtitle destinations-text">
              Explore beautiful weddings and find inspiration for your
              perfect celebration.
            </p>
          </div>

          {/* MAIN GALLERY */}
          <div className="wedding-gallery-container">
            <Swiper
              modules={[Autoplay, Pagination]}
              loop={true}
              speed={800}
              spaceBetween={24}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
                dynamicMainBullets: 5,
              }}
              slidesPerView={1}
              className="weddingGallerySlider"
            >
              <SwiperSlide>
                <div className="wedding-gallery-grid">

                  {galleryImages.map((image, index) => (
                    <div
                      className="wedding-gallery-item"
                      key={image}
                      onClick={() => openGallery(index)}
                    >
                      <Image
                        src={image}
                        alt={`Wedding moment ${index + 1}`}
                        width={800}
                        height={600}
                      />
                      <div className="gallery-image-overlay">
                        <span>+</span>
                      </div>
                    </div>
                  ))}

                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="wedding-gallery-grid">

                  {galleryImages.map((image, index) => (
                    <div
                      className="wedding-gallery-item"
                      key={`second-${image}`}
                      onClick={() => openGallery(index)}
                    >
                      <Image
                        src={image}
                        alt={`Wedding moment ${index + 1}`}
                        width={800}
                        height={600}
                      />

                      <div className="gallery-image-overlay">
                        <span>+</span>
                      </div>
                    </div>
                  ))}

                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>
      {isPopupOpen && (
        <div
          className="wedding-gallery-modal"
          onClick={closeGallery}
        >
          <button
            type="button"
            className="wedding-gallery-close"
            onClick={closeGallery}
            aria-label="Close gallery"
          >
            ×
          </button>
          <div
            className="wedding-gallery-popup-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <Swiper
              modules={[
                Navigation,
                Pagination,
                Keyboard,
              ]}
              initialSlide={activeIndex}
              slidesPerView={1}
              spaceBetween={20}
              navigation={true}
              keyboard={{
                enabled: true,
              }}
              pagination={{
                clickable: true,
              }}
              className="weddingPopupSwiper"
            >
              {galleryImages.map((image, index) => (
                <SwiperSlide key={`popup-${image}`}>
                  <div className="wedding-popup-image">
                    <Image
                      src={image}
                      alt={`Wedding moment ${index + 1}`}
                      fill
                      priority={index === activeIndex}
                      sizes="(max-width: 768px) 95vw, 85vw"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </>
  );
}