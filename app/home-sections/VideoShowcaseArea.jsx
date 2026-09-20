"use client";

import Link from "next/link";


export default function VideoShowcaseArea() {
  return (
    <section className="video-showcase-area">
      {/* Background Image */}
      <div className="video-showcase-media">
        <img
          src="/assets/images/nature-tropical-video.png"
          alt="Luxury tropical resort"
          className="video-showcase-image"
        />
      </div>

      {/* Overlay */}
      <div className="video-showcase-overlay"></div>

      {/* Play Button */}
      <div className="video-showcase-content">
        <Link
          href="/leisure-hotels"
          className="video-play-btn"
          aria-label="Play resort video"
        >
          <span className="video-play-ring video-play-ring-one"></span>

          <span className="video-play-ring video-play-ring-two"></span>

          <span className="video-play-core">
            <span className="video-play-triangle"></span>
          </span>
        </Link>
      </div>
    </section>
  );
}