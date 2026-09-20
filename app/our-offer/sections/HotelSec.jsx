import StaticHtml from "@/components/Common/StaticHtml";
import SectionSwiper from "@/components/UI/SectionSwiper";

const html = `<section class="hotel-sec">
        <div class="srcn-container">
            <div class="dest-head">
                <span class="dest-eyebrow  destinations-kicker">Sarovar Offers</span>
                <h2 class="dest-title destinations-title">Exclusive Offers at Sarovar Hotels</h2>
            </div>

            <div class="dest-slider-wrap">
                <button class="dnav dnav-prev hotel-prev" aria-label="Previous hotels">
                    <svg viewBox="0 0 24 24">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                <div class="hotel-swiper swiper">
                    <div class="swiper-wrapper">
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/sarovar-hotels-offer-img.png" alt="Sarovar Hotels x FLY91">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Sarovar Hotels x FLY91</h3>
                                    <p class="hotel-sub">Get 10% off on FLY91 flights and flat 20% off on stays and F&B
                                        at select Sarovar Hotels. Use code SAROVARFLY91. Offer valid until 15th October
                                        2026.</p>
                                    <div class=" sarovar-hotels-booking-btn">
                                        <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">Explore Offer
                                            <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>

                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/sarovar-hotels-offer-img2.png" alt="MICE Offers">
                                </div>
                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">MICE Offers</h3>
                                    <p class="hotel-sub">Elevate your corporate events with Sarovar Hotels' tailored
                                        M.I.C.E offers. Enjoy exclusive benefits and personalised service for meetings,
                                        conferences, and incentive trips.</p>
                                    <div class=" sarovar-hotels-booking-btn">
                                        <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">Explore Offer
                                            <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/sarovar-hotels-offer-im3.png" alt="Why Book Direct?">
                                </div>
                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Why Book Direct?</h3>
                                    <p class="hotel-sub">Book directly on our website to enjoy special perks and added
                                        benefits, all designed to make your stay at Sarovar more comfortable and
                                        memorable.</p>
                                    <div class=" sarovar-hotels-booking-btn">
                                        <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">Explore Offer
                                            <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/sarovar-hotels-offer-img.png" alt="Sarovar Hotels x FLY91">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Sarovar Hotels x FLY91</h3>
                                    <p class="hotel-sub">Get 10% off on FLY91 flights and flat 20% off on stays and F&B
                                        at select Sarovar Hotels. Use code SAROVARFLY91. Offer valid until 15th October
                                        2026.</p>
                                    <div class=" sarovar-hotels-booking-btn">
                                        <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">Explore Offer
                                            <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>

                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/sarovar-hotels-offer-img2.png" alt="MICE Offers">
                                </div>
                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">MICE Offers</h3>
                                    <p class="hotel-sub">Elevate your corporate events with Sarovar Hotels' tailored
                                        M.I.C.E offers. Enjoy exclusive benefits and personalised service for meetings,
                                        conferences, and incentive trips.</p>
                                    <div class=" sarovar-hotels-booking-btn">
                                        <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">Explore Offer
                                            <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/sarovar-hotels-offer-im3.png" alt="Why Book Direct?">
                                </div>
                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Why Book Direct?</h3>
                                    <p class="hotel-sub">Book directly on our website to enjoy special perks and added
                                        benefits, all designed to make your stay at Sarovar more comfortable and
                                        memorable.</p>
                                    <div class=" sarovar-hotels-booking-btn">
                                        <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">Explore Offer
                                            <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/sarovar-hotels-offer-img.png" alt="Sarovar Hotels x FLY91">
                                </div>

                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Sarovar Hotels x FLY91</h3>
                                    <p class="hotel-sub">Get 10% off on FLY91 flights and flat 20% off on stays and F&B
                                        at select Sarovar Hotels. Use code SAROVARFLY91. Offer valid until 15th October
                                        2026.</p>
                                    <div class=" sarovar-hotels-booking-btn">
                                        <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">Explore Offer
                                            <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>

                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/sarovar-hotels-offer-img2.png" alt="MICE Offers">
                                </div>
                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">MICE Offers</h3>
                                    <p class="hotel-sub">Elevate your corporate events with Sarovar Hotels' tailored
                                        M.I.C.E offers. Enjoy exclusive benefits and personalised service for meetings,
                                        conferences, and incentive trips.</p>
                                    <div class=" sarovar-hotels-booking-btn">
                                        <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">Explore Offer
                                            <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>
                        <div class="swiper-slide">
                            <article class="hotel-card">
                                <div class="hotel-card-img">
                                    <img src="/assets/images/sarovar-hotels-offer-im3.png" alt="Why Book Direct?">
                                </div>
                                <div class="hotel-card-choose">
                                    <h3 class="hotel-name">Why Book Direct?</h3>
                                    <p class="hotel-sub">Book directly on our website to enjoy special perks and added
                                        benefits, all designed to make your stay at Sarovar more comfortable and
                                        memorable.</p>
                                    <div class=" sarovar-hotels-booking-btn">
                                        <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">Explore Offer
                                            <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                                        </a>
                                    </div>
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

export default function HotelSec() {
return (
  <>
    <StaticHtml html={html} />
    <SectionSwiper name="hotel-swiper" />
  </>
);
}
