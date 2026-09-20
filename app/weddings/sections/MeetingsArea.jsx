"use client";

import Image from "next/image";

export default function MeetingsArea({ onWeddingClick }) {
  const handleWeddingClick = (e) => {
    e.preventDefault();

    if (onWeddingClick) {
      onWeddingClick();
    }
  };

  return (
    <section className="meetings-area">
      <div className="srcn-container">
        <div className="meetings-wrap">
          <div className="meetings-left">
            <span className="destinations-kicker">
              Write Your Own Story
            </span>
            <h2 className="destinations-title">
              Crafted With Care. Celebrated Your Way.
            </h2>
            <p className="stay-content-tilte">
              Plan your dream wedding at Sarovar Hotels — one of the best
              wedding hotel chains in India, offering unique venues,
              heartfelt service, and customised celebrations.
            </p>
            <p className="stay-content-tilte">
              At Sarovar Hotels, we believe your wedding celebration should
              reflect your story, your traditions, and your dreams. That’s why
              our weddings aren’t one-size-fits-all — they are thoughtfully
              crafted with warmth, love, and personal attention to every little
              detail.
            </p>
            <p className="stay-content-tilte">
              <em>
                <b>
                  This is your love story—let’s write it your way.
                </b>
              </em>
            </p>
            <div className="sarovar-hotels-booking-btn">
              <button
                type="button"
                className="wedding-popup-open sarovar-hotels-btn common-btn-area"
                onClick={handleWeddingClick}
              >
                <span>PLAN YOUR WEDDING</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
          <div className="meetings-right">
            <div className="meetings-image">              <Image
                src="/assets/images/own-story-img.png"
                alt="Write your own wedding story"
                width={900}
                height={700}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}