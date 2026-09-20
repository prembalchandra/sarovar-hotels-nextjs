import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="meetings-area">
        <div class="srcn-container">
            <div class="meetings-wrap">
                <div class="meetings-left">
                    <span class="destinations-kicker">FOOD & BEVERAGE</span>
                    <h2 class="destinations-title">Local taste, thoughtful service</h2>
                    <p class="stay-content-tilte">From relaxed breakfasts to curated celebrations, Sarovar dining brings regional ingredients, attentive service and comfortable spaces together.</p>
                    <div class="meetings-actions">
                        <a href="/experiences" class="sarovar-hotels-btn common-btn-area">Explore Experiences</a>
                    </div>
                </div>
                <div class="meetings-right">
                    <img src="/assets/images/magical-beaches-card-img.png" alt="Dining experiences">
                </div>
            </div>
        </div>
    </section>`;

export default function DiningIntro() {
  return <StaticHtml html={html} />;
}
