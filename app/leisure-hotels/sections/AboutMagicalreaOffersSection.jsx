import StaticHtml from "@/components/Common/StaticHtml";
import SectionSwiper from "@/components/UI/SectionSwiper";

const html = `<section class="about-magicalrea offers-section">
        <div class="srcn-container">
            <div class="meetings-wrap">
                <div class="meetings-right">
                    <div class="meetings-image">
                        <img src="/assets/images/magical-beaches-card-img.png" alt="magical-beaches-card-img">
                    </div>
                </div>
                <div class="meetings-left">
                    <span class=" destinations-kicker">Magical Beaches</span>
                    <h2 class="destinations-title">Where the Ocean Meets Your Soul</h2>
                    <p class="stay-content-tilte">
                      Sun kissed sands and balmy breezes. Exotic fare and exquisite spirits. Moonlit rendezvous and the gentle sound of the sea whispering sweet nothings to the shore. The beaches of India beckon the wanderer to take the plunge into a state of bliss. And perched beside some of the most spectacular sea sides, oceans of luxury that carry the Sarovar moniker. 
                    </p>
                 
                </div>
            </div>

            <div class="magicalrea-card-slider">
                     <div class="wedding-slider">
                <button class="wedding-nav wedding-nav-prev" aria-label="Previous destinations">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                        stroke-linejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                <div class="wedding-grid swiper">
                    <div class="swiper-wrapper">

                        <div class="swiper-slide wedding-card">
                            <a href="/about" class="wedding-card-link">
                                <div class="wedding-card-image">
                                    <img src="/assets/images/leisure-hotels-card1.png" alt="leisure-hotels-card">
                                </div>
                                <div class="wedding-card-overlay"></div>
                                <div class="wedding-card-content">
                                    <h3 class="wedding-card-title">The Promenade, Pondicherry</h3>
                                </div>
                            </a>
                        </div>

                         <div class="swiper-slide wedding-card">
                            <a href="/about" class="wedding-card-link">
                                <div class="wedding-card-image">
                                    <img src="/assets/images/leisure-hotels-card2.png" alt="leisure-hotels-card">
                                </div>
                                <div class="wedding-card-overlay"></div>
                                <div class="wedding-card-content">
                                    <h3 class="wedding-card-title">Le Dupleix, Pondicherry</h3>
                                </div>
                            </a>
                        </div>
                         <div class="swiper-slide wedding-card">
                            <a href="/about" class="wedding-card-link">
                                <div class="wedding-card-image">
                                    <img src="/assets/images/leisure-hotels-card3.png" alt="leisure-hotels-card">
                                </div>
                                <div class="wedding-card-overlay"></div>
                                <div class="wedding-card-content">
                                    <h3 class="wedding-card-title">Grand Continent, Anjuna -A Sarovar Portico Affiliate Hotel</h3>
                                </div>
                            </a>
                        </div>
                        <div class="swiper-slide wedding-card">
                            <a href="/about" class="wedding-card-link">
                                <div class="wedding-card-image">
                                    <img src="/assets/images/leisure-hotels-card1.png" alt="leisure-hotels-card">
                                </div>
                                <div class="wedding-card-overlay"></div>
                                <div class="wedding-card-content">
                                    <h3 class="wedding-card-title">The Promenade, Pondicherry</h3>
                                </div>
                            </a>
                        </div>

                         <div class="swiper-slide wedding-card">
                            <a href="/about" class="wedding-card-link">
                                <div class="wedding-card-image">
                                    <img src="/assets/images/leisure-hotels-card2.png" alt="leisure-hotels-card">
                                </div>
                                <div class="wedding-card-overlay"></div>
                                <div class="wedding-card-content">
                                    <h3 class="wedding-card-title">Le Dupleix, Pondicherry</h3>
                                </div>
                            </a>
                        </div>
                         <div class="swiper-slide wedding-card">
                            <a href="/about" class="wedding-card-link">
                                <div class="wedding-card-image">
                                    <img src="/assets/images/leisure-hotels-card3.png" alt="leisure-hotels-card">
                                </div>
                                <div class="wedding-card-overlay"></div>
                                <div class="wedding-card-content">
                                    <h3 class="wedding-card-title">Grand Continent, Anjuna -A Sarovar Portico Affiliate Hotel</h3>
                                </div>
                            </a>
                        </div>
                       
                       

                    </div>
                </div>
                <button class="wedding-nav wedding-nav-next" aria-label="Next destinations">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                        stroke-linejoin="round">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </button>
            </div>
            </div>

        </div>
    </section>`;

export default function AboutMagicalreaOffersSection() {
return (
  <>
    <StaticHtml html={html} />
    <SectionSwiper name="wedding-grid" />
  </>
);
}
