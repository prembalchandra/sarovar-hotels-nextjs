"use client";

import { useState } from "react";
import GoogleMapEmbed from "./GoogleMapEmbed";

export default function HotelMap({
  hotels = [],
  defaultSelected = null,
  title = "Explore Our Hotel Locations",
}) {
  const [selectedHotel, setSelectedHotel] = useState(
    defaultSelected || (hotels.length > 0 ? hotels[0] : null)
  );

  const query = selectedHotel
    ? `${selectedHotel.title || selectedHotel.name}, ${selectedHotel.location || selectedHotel.city || ""}`
    : "Sarovar Hotels India";

  return (
    <div className="hotel-map-section-container" style={{ margin: "2rem 0" }}>
      {title && <h3 style={{ marginBottom: "1rem", color: "#1a1a1a" }}>{title}</h3>}

      <div
        className="hotel-map-grid"
        style={{
          display: "grid",
          gridTemplateColumns: hotels.length > 0 ? "300px 1fr" : "1fr",
          gap: "1.5rem",
          alignItems: "stretch",
        }}
      >
        {hotels.length > 0 && (
          <div
            className="hotel-list-sidebar"
            style={{
              maxHeight: "450px",
              overflowY: "auto",
              background: "#f9f9f9",
              padding: "1rem",
              borderRadius: "12px",
              border: "1px solid #eee",
            }}
          >
            <span
              style={{
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#666",
                display: "block",
                marginBottom: "0.75rem",
                fontWeight: "600",
              }}
            >
              Select Hotel ({hotels.length})
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {hotels.map((hotel, idx) => {
                const isSelected = selectedHotel?.slug === hotel.slug || selectedHotel?.title === hotel.title;
                return (
                  <button
                    key={hotel.slug || idx}
                    type="button"
                    onClick={() => setSelectedHotel(hotel)}
                    style={{
                      textAlign: "left",
                      padding: "0.75rem",
                      borderRadius: "8px",
                      border: isSelected ? "2px solid #b89047" : "1px solid #e2e2e2",
                      background: isSelected ? "#fffdf8" : "#ffffff",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <div style={{ fontWeight: isSelected ? "700" : "600", fontSize: "0.95rem", color: "#222" }}>
                      {hotel.title || hotel.name}
                    </div>
                    {(hotel.location || hotel.city) && (
                      <div style={{ fontSize: "0.8rem", color: "#666", marginTop: "4px" }}>
                        <i className="fa-solid fa-location-dot" style={{ marginRight: "4px", color: "#b89047" }}></i>
                        {hotel.location || hotel.city}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <GoogleMapEmbed
          query={query}
          height="450px"
          title={selectedHotel ? selectedHotel.title : title}
        />
      </div>
    </div>
  );
}
