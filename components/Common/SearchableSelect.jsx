"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

export default function SearchableSelect({
  label,
  iconClass,
  options,
  value,
  onChange,
  searchPlaceholder,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const listboxId = useId();

  const filteredOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return options;
    }

    return options.filter((option) =>
      option.toLowerCase().includes(normalizedQuery)
    );
  }, [options, query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      return;
    }

    inputRef.current?.focus();

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  const selectOption = (option) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div
      className={`destination-filter-control ${
        isOpen ? "is-open" : ""
      }`}
      ref={rootRef}
    >
      <span className="destination-filter-icon">
        <i className={iconClass}></i>
      </span>

      <span className="destination-filter-copy">
        <span className="destination-filter-label">{label}</span>
        <button
          aria-controls={isOpen ? listboxId : undefined}
          aria-expanded={isOpen}
          className="destination-filter-trigger"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          <span>{value}</span>
          <i className="fa-solid fa-chevron-down"></i>
        </button>
      </span>

      {isOpen ? (
        <div className="destination-search-menu">
          <input
            aria-label={`Search ${label.toLowerCase()}`}
            className="destination-search-input"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            ref={inputRef}
            type="search"
            value={query}
          />

          <div className="destination-search-options" id={listboxId}>
            {filteredOptions.map((option) => (
              <button
                className={`destination-search-option ${
                  option === value ? "active" : ""
                }`}
                key={option}
                onClick={() => selectOption(option)}
                type="button"
              >
                {option}
              </button>
            ))}

            {filteredOptions.length === 0 ? (
              <span className="destination-search-empty">No result found</span>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
