"use client";

import { useEffect } from "react";
import Swiper from "swiper";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const focusAreas = [
  {
    title: "Education & Skill Development",
    description:
      "Empowering individuals through education, vocational training and career opportunities for a brighter future.",
    icon: "/assets/images/icon/education-icon.png",
    iconAlt: "Education icon",
    cardClass: "media-resource-card-brand",
    iconClass: "media-resource-icon-brand",
  },
  {
    title: "Health & Well-being",
    description:
      "Supporting healthcare, hygiene, nutrition and wellness initiatives to improve the quality of life in local communities.",
    icon: "/assets/images/icon/health-icon.png",
    iconAlt: "Health icon",
    cardClass: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
  },
  {
    title: "Environmental Sustainability",
    description:
      "Protecting natural resources through conservation, waste reduction, responsible operations and environmental awareness.",
    icon: "/assets/images/icon/environmental-icon.png",
    iconAlt: "Environmental icon",
    cardClass: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
  },
  {
    title: "Community Development",
    description:
      "Creating lasting social impact by supporting local livelihoods, infrastructure and community welfare programmes.",
    icon: "/assets/images/icon/development-icon.png",
    iconAlt: "Community development icon",
    cardClass: "media-resource-card-hotel",
    iconClass: "media-resource-icon-hotel",
  },
  {
    title: "Heritage & Culture",
    description:
      "Celebrating and preserving India's rich cultural heritage while promoting local traditions, arts and crafts.",
    icon: "/assets/images/icon/heritage-icon.png",
    iconAlt: "Heritage icon",
    cardClass: "media-resource-card-executive",
    iconClass: "media-resource-icon-executive",
  },
];

export default function MediaResourcesSectionOffersSection() {
  useEffect(() => {
    const swiper = new Swiper(".media-resources-slider", {
      modules: [Pagination],

      slidesPerView: 1,
      spaceBetween: 20,

      pagination: {
        el: ".media-resources-pagination",
        clickable: true,
      },

      breakpoints: {
        576: {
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
      },

      observer: true,
      observeParents: true,
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <section className="media-resources-section offers-section">
      <div className="srcn-container">
        <div className="press-release-conter media-resources-heading">
          <span className="destinations-kicker media-resources-eyebrow">
            Our Focus Areas
          </span>
          <h2 className="destinations-title media-resources-title">
            Areas of Impact
          </h2>

          <p>
            Driving positive change through responsible hospitality and
            community initiatives.
          </p>
        </div>

        <div className="media-resources-grid swiper media-resources-slider">
          <div className="swiper-wrapper">

            {focusAreas.map((item) => (
              <article
                className={`media-resource-card ${item.cardClass} swiper-slide`}
                key={item.title}
              >
                <div
                  className={`media-resource-icon ${item.iconClass}`}
                >
                  <img
                    src={item.icon}
                    alt={item.iconAlt}
                  />
                </div>
                <div className="media-resource-content">
                  <h3 className="media-resource-name discover-wraper-card__name">
                    {item.title}
                  </h3>

                  <p className="media-resource-description discover-wraper-card__desc">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="swiper-pagination media-resources-pagination wedding-gallery-pagination" />

        </div>
      </div>
    </section>
  );
}