import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="journey-section-area ">
        <div class="srcn-container">
            <div class="journey-bg-img" style="background-image: url(/assets/images/book-drect-banner.jpg);">
                <div class="journey-content-area">
                    <div class="journey-content">

                        <h2 class="destinations-title">Why Book Direct?</h2>
                        <p class="destinations-text">More flexibility. More benefits. More reasons to stay.</p>
                        <div class=" sarovar-hotels-booking-btn">
                            <a href="/book-your-stay" class="sarovar-hotels-btn common-btn-area">Book Your Stay
                                <span class="arrow-btn"> <i class="fa fa-arrow-up"></i></span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>`;

export default function JourneySectionArea() {
  return <StaticHtml html={html} />;
}
