import StaticHtml from "@/components/Common/StaticHtml";
import SectionSwiper from "@/components/UI/SectionSwiper";

const html = `<section class="hotel-sec">
        <div class="srcn-container">
            <div class="dest-head">
                <span class="dest-eyebrow  destinations-kicker">Meeting Destinations</span>
                <h2 class="dest-title destinations-title">Your Business Destination Starts Here</h2>
            </div>

            <div class="dest-slider-wrap">
                <button class="dnav dnav-prev hotel-prev" aria-label="Previous hotels">
                    <svg viewBox="0 0 24 24">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                <div class="choose-swiper swiper">
                    <div class="swiper-wrapper">

                        
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/conference-hotels.png" alt="Sarovar Premiere">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Corporate Stays</h3>
                                    <p class="hotel-sub">Comfortable rooms, convenient locations and thoughtful amenities for business travellers.</p>
                                </div>
                            </article>
                        </div>

                     
                      <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/conference-hotels.png" alt="Sarovar Premiere">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Corporate Stays</h3>
                                    <p class="hotel-sub">Comfortable rooms, convenient locations and thoughtful amenities for business travellers.</p>
                                </div>
                            </article>
                        </div>
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/conference-hotels.png" alt="Sarovar Premiere">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Corporate Stays</h3>
                                    <p class="hotel-sub">Comfortable rooms, convenient locations and thoughtful amenities for business travellers.</p>
                                </div>
                            </article>
                        </div>
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/conference-hotels.png" alt="Sarovar Premiere">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Corporate Stays</h3>
                                    <p class="hotel-sub">Comfortable rooms, convenient locations and thoughtful amenities for business travellers.</p>
                                </div>
                            </article>
                        </div>

                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/conference-hotels.png" alt="Sarovar Premiere">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Corporate Stays</h3>
                                    <p class="hotel-sub">Comfortable rooms, convenient locations and thoughtful amenities for business travellers.</p>
                                </div>
                            </article>
                        </div>
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/conference-hotels.png" alt="Sarovar Premiere">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Corporate Stays</h3>
                                    <p class="hotel-sub">Comfortable rooms, convenient locations and thoughtful amenities for business travellers.</p>
                                </div>
                            </article>
                        </div>


                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/conference-hotels.png" alt="Sarovar Premiere">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Corporate Stays</h3>
                                    <p class="hotel-sub">Comfortable rooms, convenient locations and thoughtful amenities for business travellers.</p>
                                </div>
                            </article>
                        </div>


                    </div>
                </div>

                <button class="dnav dnav-next hotel-next" aria-label="Next hotels">
                    <svg viewBox="0 0 24 24">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </button>
            </div>
        </div>
    </section>`;

export default function HotelSec2() {
return (
  <>
    <StaticHtml html={html} />
    <SectionSwiper name="choose-swiper" />
  </>
);
}
