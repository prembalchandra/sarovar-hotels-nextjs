import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="sarovar-offers-section-area instagram-section ">
        <div class="srcn-container">
            <div class="sarovar-offers-wraper__head">
                <h2 class="section__title destinations-title">sarovar-offers Your Stay Style</h2>
                <p class="section__subtitle stay-content-tilte">Find the perfect stay for your travel style and budget.</p>
            </div>

            <div class="sarovar-offers-wraper-tab-area">
                <div class="tabs" role="tablist" aria-label="Filter brands by category">
                    <button class="sarovar-offers-wraper-tab is-active" data-filter="all" role="tab" aria-selected="true">All Offers</button>
                    <button class="sarovar-offers-wraper-tab" data-filter="premium" role="tab" aria-selected="false">Stay Offers</button>
                    <button class="sarovar-offers-wraper-tab" data-filter="food-and-dining" role="tab" aria-selected="false">Food & Dining</button>
                    <button class="sarovar-offers-wraper-tab" data-filter="business" role="tab" aria-selected="false">Business</button>
                    <button class="sarovar-offers-wraper-tab" data-filter="family" role="tab"aria-selected="false">Family</button>
                    <button class="sarovar-offers-wraper-tab" data-filter="seasonal" role="tab" aria-selected="false">Seasonal</button>
                    <button class="sarovar-offers-wraper-tab" data-filter="partner" role="tab" aria-selected="false">Partner Offers</button>
                </div>
            </div>

                <div class="sarovar-offers-wraper-grid" id="sarovar-offers-wraper-grid">
                    <article class="sarovar-offers-wraper-card" data-category="premium">
                        <div class="sarovar-offers-wraper-box">
                            <div class="sarovar-offers-wraper-card__img">
                                <img src="/assets/images/sarovar-hotels-banner.png" alt="Sarovar Premiere property">
                            </div>
                            <div class="sarovar-offers-wraper-card__body">
                                <h3 class="sarovar-offers-wraper-card__name">Sarovar Premiere</h3>
                                <p class="sarovar-offers-wraper-card__desc">Offers Food & Dining 5-star properties that resonate
                                    with a
                                    cosmopolitan vibe.</p>
                            </div>
                        </div>
                    </article>



                    <p class="grid__empty" hidden>No brands in this category yet.</p>
                </div>
            </div>
        </div>
    </section>`;

export default function SarovarOffersSectionAreaInstagramSection() {
  return <StaticHtml html={html} />;
}
