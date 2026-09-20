"use client";

import Link from "next/link";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const thumbImages = [
  "/assets/images/weddings-banner-img1.png",
  "/assets/images/weddings-banner-img.png",
  "/assets/images/weddings-banner-img2.png",
  "/assets/images/weddings-banner-img3.png",
  "/assets/images/weddings-banner-img1.png",
];

const initialImage = "/assets/images/weddings-banner-img.png";

export default function WeddingHero() {
  const [activeImage, setActiveImage] = useState(initialImage);

  return (
    <section className="wedding-hero home-wedding-hero">

        <div className="home-wedding-grid wedding-grids">
          <div className="home-wedding-media wedding-media">
            <img src={activeImage} alt="Wedding couple" />
          </div>

          <div className="home-wedding-content-col">
            <div className="wedding-content home-wedding-content">
              <div className="wedding-content--area">
                <span className="tagline destinations-kicker">Weddings @ Sarovar Hotels</span>
                <h2 className="destinations-title">Create Your Own Story</h2>
                <p className="destinations-text">
                  Turn every journey into a memorable experience with stays crafted around comfort, discovery, and delight.
                </p>
                <div className="wedding-btn-area">
                  <Link href="/weddings" className="wedding-btn common-btn-area">
                    Explore More
                  </Link>
                </div>
              </div>
            </div>

            <div className="home-wedding-thumbs-wrap">
              <Swiper
                modules={[Autoplay]}
                loop={true}
                speed={800}
                spaceBetween={22}
                slideToClickedSlide={true}
                autoplay={{ delay: 2200, disableOnInteraction: false }}
                pagination={{
                  clickable: true,
                  dynamicBullets: true,
                  dynamicMainBullets: 5,
                }}
                breakpoints={{
                  0: { slidesPerView: 2 },
                  576: { slidesPerView: 3 },
                  992: { slidesPerView: 4 },
                }}
                onSlideChange={(swiper) => {
                  const currentImage = thumbImages[swiper.realIndex];
                  if (currentImage) setActiveImage(currentImage);
                }}
                className="wedding-thumbs"
              >
                {thumbImages.map((image, index) => (
                  <SwiperSlide key={`${image}-${index}`}>
                    <button
                      className={`thumb-card${activeImage === image ? " is-active" : ""}`}
                      type="button"
                      onClick={() => setActiveImage(image)}
                    >
                      <img src={image} alt={`Wedding celebration ${index + 1}`} />
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      
    </section>
  );
}
