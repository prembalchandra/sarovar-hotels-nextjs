"use client";

export default function GoogleMapEmbed({
  query = "Sarovar Hotels Head Office New Delhi",
  height = "400px",
  title = "Location Map",
  className = "",
}) {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div
      className={`map-embed-wrapper ${className}`}
      style={{
        position: "relative",
        width: "100%",
        height: height,
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
      }}
    >
      <iframe
        title={title}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={mapSrc}
      />
    </div>
  );
}
