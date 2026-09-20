"use client";

import { useEffect } from "react";
import Swiper from "swiper";
import { Pagination, Autoplay, Navigation, Grid } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/grid";

function getPaginationElement(element, name) {
  const existingPagination = Array.from(element.children).find((child) =>
    child.classList.contains("swiper-pagination")
  );

  if (existingPagination) {
    existingPagination.classList.add("common-slider-pagination", `${name}-pagination`);
    return existingPagination;
  }

  const pagination = document.createElement("div");
  pagination.className = `swiper-pagination common-slider-pagination ${name}-pagination`;
  element.appendChild(pagination);
  return pagination;
}

const sliderOptions = {
  "wedding-thumbs": {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: 800,
    spaceBetween: 22,
    autoplay: { delay: 2000, disableOnInteraction: false },
    breakpoints: { 0: { slidesPerView: 1.35 }, 576: { slidesPerView: 2.35 }, 992: { slidesPerView: 3.35 } },
  },
  "hotel-swiper": {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: 800,
    spaceBetween: 24,
    autoplay: { delay: 2500, disableOnInteraction: false },
    navigation: {
      prevEl: ".hotel-prev, .dnav-prev",
      nextEl: ".hotel-next, .dnav-next",
    },
    breakpoints: { 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
  },
  "dest-swiper": {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: 800,
    spaceBetween: 20,
    autoplay: { delay: 2500, disableOnInteraction: false },
    navigation: {
      prevEl: ".dest-prev, .dnav-prev",
      nextEl: ".dest-next, .dnav-next",
    },
    breakpoints: { 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
  },
  "choose-swiper": {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: 800,
    spaceBetween: 24,
    autoplay: { delay: 2500, disableOnInteraction: false },
    breakpoints: { 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 4 } },
  },
  "wedding-grid": {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: 800,
    spaceBetween: 20,
    autoplay: { delay: 3000, disableOnInteraction: false },
    breakpoints: { 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
  },
  "wedding-beneeits-slider": {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: 800,
    spaceBetween: 20,
    autoplay: { delay: 3000, disableOnInteraction: false },
    breakpoints: { 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
  },
  weddingGallerySlider: {
    modules: [Navigation, Pagination, Autoplay, Grid],
    loop: false,
    speed: 800,
    spaceBetween: 20,
    grid: { rows: 2, fill: "row" },
    autoplay: { delay: 3500, disableOnInteraction: false },
    breakpoints: { 0: { slidesPerView: 1, grid: { rows: 1 } }, 768: { slidesPerView: 2, grid: { rows: 2 } }, 1200: { slidesPerView: 3, grid: { rows: 2 } } },
  },
  "media-resources-slider": {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: 800,
    spaceBetween: 24,
    autoplay: { delay: 3000, disableOnInteraction: false },
    breakpoints: { 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
  },
  instagramSlider: {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: 800,
    spaceBetween: 15,
    autoplay: { delay: 2500, disableOnInteraction: false },
    breakpoints: { 0: { slidesPerView: 2 }, 768: { slidesPerView: 4 } },
  },
};

export default function SectionSwiper({ name }) {
  useEffect(() => {
    const options = sliderOptions[name];
    if (!options) return undefined;

    const elements = document.querySelectorAll(`.swiper.${name}, .${name}.swiper`);
    elements.forEach((element) => {
      if (options.mobileMax && window.innerWidth > options.mobileMax) {
        if (element.swiper) element.swiper.destroy(true, true);
        return;
      }

      if (!element.swiper) {
        const { mobileMax, ...swiperOptions } = options;
        const paginationElement = getPaginationElement(element, name);
        new Swiper(element, {
          ...swiperOptions,
          pagination: {
            el: paginationElement,
            clickable: true,
          },
        });
      }
    });

    return () => {
      elements.forEach((element) => {
        if (element.swiper) element.swiper.destroy(true, true);
      });
    };
  }, [name]);

  return null;
}
