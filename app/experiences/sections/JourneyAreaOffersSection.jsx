import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="journey-area offers-section">
        <div class="srcn-container">
            <div class="meetings-wrap">
                <div class="meetings-left">
                    <span class=" destinations-kicker">Journey</span>
                    <h2 class="destinations-title">Experiences Designed Around You</h2>
                    <p class="stay-content-tilte">
                       Every journey is different. Some are about slowing down, reconnecting, and discovering new places. Others are about getting business done, staying close to what matters, or finding a moment of peace. At Sarovar Hotels, we create experiences thoughtfully designed around the way you travel
                    </p>
                    <p class="stay-content-tilte">


From relaxing leisure escapes and productive business stays to peaceful pilgrimages, our hotels combine comfort, convenience, and warm hospitality across destinations that matter to you. Whether you are travelling for a weekend getaway, an important business trip, or a spiritual journey, discover stays that make every moment more meaningful.
                    </p>

                 
                </div>
                <div class="meetings-right">
                    <div class="meetings-image">
                        <img src="/assets/images/journey-card-banner.jpg"
                            alt="journey-card-banner">
                    </div>
                </div>

            </div>
           
        </div>
    </section>`;

export default function JourneyAreaOffersSection() {
  return <StaticHtml html={html} />;
}
