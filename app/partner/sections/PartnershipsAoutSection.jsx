import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="journey-area offers-section">
        <div class="srcn-container">
            <div class="meetings-wrap">
                <div class="meetings-left">
                    <span class=" destinations-kicker">About Partnerships</span>
                    <h2 class="destinations-title">Partnerships Built on Trust</h2>
                    <p class="stay-content-tilte">
At Sarovar Hotels, we believe great partnerships create exceptional guest experiences. Whether you're a corporate organisation, travel partner, event planner or business affiliate, we offer flexible collaboration models, dedicated support and a growing network of hotels across India                    </p>
                    <p class="stay-content-tilte">


Together, we can create memorable journeys while delivering value for your customers and your business.                    </p>

                 
                </div>
                <div class="meetings-right">
                    <div class="meetings-image">
                        <img src="/assets/images/Partnershipsabout-img.png"
                            alt="Partnershipsabout-img">
                    </div>
                </div>

            </div>
           
        </div>
    </section>`;

export default function JourneyAreaOffersSection() {
    return <StaticHtml html={html} />;
}
