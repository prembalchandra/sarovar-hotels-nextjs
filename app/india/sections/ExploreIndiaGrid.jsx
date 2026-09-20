"use client";

import { useMemo, useState, useEffect } from "react";
import SearchableSelect from "@/components/Common/SearchableSelect";
import { exploreIndiaCities } from "@/data/cityHotelData";

const pageSize = 12;
const allStatesLabel = "All States";
const allCitiesLabel = "All Cities";

export default function ExploreIndiaGrid() {
  const [selectedState, setSelectedState] = useState(allStatesLabel);
  const [selectedCity, setSelectedCity] = useState(allCitiesLabel);
  const [filters, setFilters] = useState({
    state: allStatesLabel,
    city: allCitiesLabel,
  });
  const [page, setPage] = useState(1);

  const stateOptions = useMemo(
    () => [
      allStatesLabel,
      ...Array.from(
        new Set(exploreIndiaCities.map((city) => city.state))
      ).sort((a, b) => a.localeCompare(b)),
    ],
    []
  );

  const cityOptions = useMemo(() => {
    const cities =
      selectedState === allStatesLabel
        ? exploreIndiaCities
        : exploreIndiaCities.filter((city) => city.state === selectedState);

    return [
      allCitiesLabel,
      ...cities
        .map((city) => city.name)
        .sort((a, b) => a.localeCompare(b)),
    ];
  }, [selectedState]);

  const filteredCities = useMemo(() => {
    return exploreIndiaCities.filter(
      (city) =>
        (filters.state === allStatesLabel || city.state === filters.state) &&
        (filters.city === allCitiesLabel || city.name === filters.city)
    );
  }, [filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCities.length / pageSize)
  );

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const visibleCities = filteredCities.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const updateState = (value) => {
    setSelectedState(value);
    setSelectedCity(allCitiesLabel);
  };

  const updateCity = (value) => {
    setSelectedCity(value);
  };

  const applyFilters = (event) => {
    event.preventDefault();
    setFilters({
      state: selectedState,
      city: selectedCity,
    });
    setPage(1);
  };

  const goToPrevious = () => {
    setPage((currentPage) => Math.max(1, currentPage - 1));
  };

  const goToNext = () => {
    setPage((currentPage) => Math.min(totalPages, currentPage + 1));
  };

  return (
    <section className="explore-india-section discover-friendly-sec">
      <div className="srcn-container explore-india-container">
        <div className="explore-india-heading">
          <span className="dest-eyebrow destinations-kicker">
            Explore
          </span>

          <h2 className="dest-title destinations-title">
            Discover India
          </h2>
        </div>

        <form
          className="destination-filter-bar"
          aria-label="India destination filters"
          onSubmit={applyFilters}
        >
          <SearchableSelect
            iconClass="fa-solid fa-location-dot"
            label="State"
            onChange={updateState}
            options={stateOptions}
            searchPlaceholder="Search state"
            value={selectedState}
          />

          <SearchableSelect
            iconClass="fa-regular fa-building"
            label="City"
            onChange={updateCity}
            options={cityOptions}
            searchPlaceholder="Search city"
            value={selectedCity}
          />

          <button className="destination-filter-submit sarovar-hotels-btn common-btn-area" type="submit">
            <i className="fa-solid fa-magnifying-glass"></i>
            Search
          </button>
        </form>

        <div className="explore-india-grid">
          {visibleCities.map((city) => (
            <article
              className="explore-india-card"
              key={city.slug}
            >
              <a
                href={`/hotels-in-${city.slug}`}
                className="discover-india-link"
              >
                <img
                  src={city.image}
                  alt={city.name}
                />

                <div className="discover-card-content">
                  <h3>{city.name}</h3>

                  <div className="discover-icon">
                    <img
                      src="/assets/images/icon/hotels-icon.png"
                      alt="Hotels"
                    />

                    <span>{city.count} Hotels</span>
                  </div>

                  <span className="discover-card-button">
                    View Hotels
                    <span className="arrow-btn">
                      <i className="fa fa-arrow-up"></i>
                    </span>
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>

        {visibleCities.length === 0 && (
          <p className="hotel-preferences-empty">
            No city found.
          </p>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div
            className="discover-pagination"
            aria-label="India destination pagination"
          >
            <button
              className="discover-pagination-btn"
              id="indiaStatePrev"
              type="button"
              onClick={goToPrevious}
              disabled={page === 1}
              aria-label="Previous page"
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>

            <div
              className="discover-pagination-numbers"
              id="indiaStatePagination"
            >
              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`discover-pagination-number ${
                    item === page ? "active" : ""
                  }`}
                  onClick={() => setPage(item)}
                  aria-label={`Go to page ${item}`}
                  aria-current={
                    item === page ? "page" : undefined
                  }
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              className="discover-pagination-btn"
              id="indiaStateNext"
              type="button"
              onClick={goToNext}
              disabled={page === totalPages}
              aria-label="Next page"
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
