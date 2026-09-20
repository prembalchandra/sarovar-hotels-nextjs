"use client";

import Link from "next/link";

export default function HomeHeroSection() {
  return (
    <section
      className="home-hero"
      style={{
        backgroundImage: "url('/assets/images/home_hero_bg.png')",
      }}
    >
      {/* Video on top of background image */}
      <video
        className="home-hero__video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src="/assets/images/home_hero_video.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay */}
      <div className="home-hero__overlay"></div>

      {/* Content */}
      <div className="home-hero__container">
        <div className="home-hero__content">
          <h1>
            Where Every Stay
            <br />
            Feels Personal
          </h1>

          <p>Thoughtful hospitality, wherever you go.</p>

          <Link href="/hotels" className="home-hero__button">
            FIND YOUR STAY
          </Link>
        </div>
      </div>
    </section>
  );
}