import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="leadership-team-section-area meetings-area">
        <div class="srcn-container">
            <div class="meetings-wrap">
                <div class="meetings-left">
                    <span class="destinations-kicker">JOIN OUR TEAM</span>
                    <h2 class="destinations-title">Hospitality careers with purpose</h2>
                    <p class="stay-content-tilte">Sarovar brings together hotel operations, culinary, sales, service and leadership roles across destinations.</p>
                    <div class="meetings-actions">
                        <a href="/our-team" class="common-btn-area">Meet Our Team</a>
                    </div>
                </div>
                <div class="meetings-right">
                    <img src="/assets/images/people-behind-img1.png" alt="Careers at Sarovar">
                </div>
            </div>
        </div>
    </section>`;

export default function CareersIntro() {
  return <StaticHtml html={html} />;
}
