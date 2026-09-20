"use client";

import { useState } from "react";

const tabs = [
  { label: "All Brands", value: "all" },
  { label: "Premium", value: "premium" },
  { label: "Upscale", value: "upscale" },
  { label: "Mid-Scale", value: "midscale" },
  { label: "Value", value: "value" },
  { label: "DINING & EXPERIENCES", value: "dining" },
];

const brands = [
  {
    category: "premium",
    name: "Sarovar Premiere",
    logo: "/asstes/images/logo/sarovar-logo.png",
    image: "/asstes/images/sarovar-hotels-banner.png",
    alt: "Sarovar Premiere property",
    description:
      "Offers upscale 5-star properties that resonate with a cosmopolitan vibe.",
  },
  {
    category: "upscale",
    name: "Sarovar Portico",
    logo: "/asstes/images/logo/sarovar-logo.png",
    image: "/asstes/images/sarovar-hotels-banner.png",
    alt: "Sarovar Portico property",
    description:
      "Offers full-service 3- and 4-star hotels with convenient access to commercial and tourist centers.",
  },
  {
    category: "value",
    name: "Hometel",
    logo: "/asstes/images/logo/sarovar-logo.png",
    image: "/asstes/images/sarovar-hotels-banner.png",
    alt: "Hometel property",
    description:
      "A vibrant value brand that redefines the concept of an economy hotel.",
  },
  {
    category: "premium",
    name: "Royal Tulip",
    logo: "/asstes/images/logo/sarovar-logo.png",
    image: "/asstes/images/sarovar-hotels-banner.png",
    alt: "Royal Tulip property",
    description:
      "Luxury stays, fine dining, and exceptional service define the Royal Tulip experience.",
  },
  {
    category: "upscale",
    name: "Golden Tulip",
    logo: "/asstes/images/logo/sarovar-logo.png",
    image: "/asstes/images/sarovar-hotels-banner.png",
    alt: "Golden Tulip property",
    description:
      "Transforms your trip into a wonderland full of luxury and special touches.",
  },
  {
    category: "midscale",
    name: "Tulip Inn",
    logo: "/asstes/images/logo/sarovar-logo.png",
    image: "/asstes/images/sarovar-hotels-banner.png",
    alt: "Tulip Inn property",
    description:
      "Provides comfortable accommodations, modern amenities, and warm hospitality for a delightful stay.",
  },
  {
    category: "premium",
    name: "Royal Tulip",
    logo: "/asstes/images/logo/sarovar-logo.png",
    image: "/asstes/images/sarovar-hotels-banner.png",
    alt: "Royal Tulip property",
    description:
      "Luxury stays, fine dining, and exceptional service define the Royal Tulip experience.",
  },
  {
    category: "upscale",
    name: "Golden Tulip",
    logo: "/asstes/images/logo/sarovar-logo.png",
    image: "/asstes/images/sarovar-hotels-banner.png",
    alt: "Golden Tulip property",
    description:
      "Transforms your trip into a wonderland full of luxury and special touches.",
  },
  {
    category: "midscale",
    name: "Tulip Inn",
    logo: "/asstes/images/logo/sarovar-logo.png",
    image: "/asstes/images/sarovar-hotels-banner.png",
    alt: "Tulip Inn property",
    description:
      "Provides comfortable accommodations, modern amenities, and warm hospitality for a delightful stay.",
  },
];

export default function DiscoverSectionAreaInstagramSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredBrands =
    activeFilter === "all"
      ? brands
      : brands.filter((brand) => brand.category === activeFilter);

  return (
    <section className="discover-section-area instagram-section">
      <div className="srcn-container">
        <div className="discover-wraper__head">
          <h2 className="section__title destinations-title">
            Discover Your Stay Style
          </h2>

          <p className="section__subtitle stay-content-tilte">
            Find the perfect stay for your travel style and budget.
          </p>
        </div>

        {/* Tabs */}
        <div className="discover-wraper-tab-area">
          <div
            className="tabs"
            role="tablist"
            aria-label="Filter brands by category"
          >
            {tabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                className={`discover-wraper-tab ${
                  activeFilter === tab.value ? "is-active" : ""
                }`}
                role="tab"
                aria-selected={activeFilter === tab.value}
                onClick={() => setActiveFilter(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="discover-wraper-grid">
            {filteredBrands.length > 0 ? (
              filteredBrands.map((brand, index) => (
                <article
                  className="discover-wraper-card"
                  data-category={brand.category}
                  key={`${brand.name}-${index}`}
                >
                  <div className="discover-wraper-box">

                    {/* Logo */}
                    <div className="discover-wraper-card__logo">
                      <img
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                      />
                    </div>

                    {/* Image */}
                    <div className="discover-wraper-card__img">
                      <img
                        src={brand.image}
                        alt={brand.alt}
                      />
                    </div>
                    <div className="discover-wraper-card__body">
                      <h3 className="discover-wraper-card__name">
                        {brand.name}
                      </h3>

                      <p className="discover-wraper-card__desc">
                        {brand.description}
                      </p>
                    </div>

                  </div>
                </article>
              ))
            ) : (
              <p className="grid__empty">
                No brands in this category yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}