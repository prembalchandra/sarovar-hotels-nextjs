import StaticHtml from "@/components/Common/StaticHtml";
import SectionSwiper from "@/components/UI/SectionSwiper";

const html = `<section class="biz-friendly-sec">
        <div class="srcn-container">
            <div class="dest-head">
                <span class="dest-eyebrow  destinations-kicker">Explore</span>
                <h2 class="dest-title destinations-title">Business-Friendly Destinations</h2>
            </div>

            <div class="dest-slider-wrap">
                <button class="dnav dnav-prev dest-prev" aria-label="Previous destinations">
                    <svg viewBox="0 0 24 24">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                <div class="dest-swiper swiper">
                    <div class="swiper-wrapper">

                        <div class="swiper-slide">
                            <a href="/meeting" class="dest-card">
                                <img src="https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=75"
                                    alt="Delhi NCR">
                                <span class="dest-card-overlay"></span>
                                <div class="dest-card-content">
                                    <h3>Delhi NCR</h3>
                                    <p>Business hubs, airports and corporate districts.</p>
                                </div>
                            </a>
                        </div>

                        <div class="swiper-slide">
                            <a href="/meeting" class="dest-card">
                                <img src="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=75"
                                    alt="Mumbai">
                                <span class="dest-card-overlay"></span>
                                <div class="dest-card-content">
                                    <h3>Mumbai</h3>
                                    <p>A strategic base for business, finance and industry.</p>
                                </div>
                            </a>
                        </div>

                        <div class="swiper-slide">
                            <a href="/meeting" class="dest-card">
                                <img src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=600&q=75"
                                    alt="Bengaluru">
                                <span class="dest-card-overlay"></span>
                                <div class="dest-card-content">
                                    <h3>Bengaluru</h3>
                                    <p>Stay close to technology and innovation hubs.</p>
                                </div>
                            </a>
                        </div>

                        <div class="swiper-slide">
                            <a href="/meeting" class="dest-card">
                                <img src="https://images.unsplash.com/photo-1600100397608-f827588e5db3?auto=format&fit=crop&w=600&q=75"
                                    alt="Hyderabad">
                                <span class="dest-card-overlay"></span>
                                <div class="dest-card-content">
                                    <h3>Hyderabad</h3>
                                    <p>Convenient stays for corporate and technology travel.</p>
                                </div>
                            </a>
                        </div>

                        <div class="swiper-slide">
                            <a href="/meeting" class="dest-card">
                                <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"
                                    alt="Chennai">
                                <span class="dest-card-overlay"></span>
                                <div class="dest-card-content">
                                    <h3>Chennai</h3>
                                    <p>Coastal gateway for manufacturing and trade.</p>
                                </div>
                            </a>
                        </div>

                    </div>
                </div>

                <button class="dnav dnav-next dest-next" aria-label="Next destinations">
                    <svg viewBox="0 0 24 24">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </button>
            </div>
        </div>
    </section>`;

export default function BizFriendlySec() {
return (
  <>
    <StaticHtml html={html} />
    <SectionSwiper name="dest-swiper" />
  </>
);
}
