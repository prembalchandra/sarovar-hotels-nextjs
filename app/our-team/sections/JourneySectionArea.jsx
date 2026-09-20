import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="journey-section-area ">
        <div class="srcn-container">
            <div class="journey-bg-img" style="background-image: url(/assets/images/team-banner-img.png);">
                <div class="journey-content-area">
                    <div class="journey-content">
                        <span class="brands-sub-title">CAREERS AT SAROVAR</span>
                        <h2 class="destinations-title">CAREERS AT SAROVAR</h2>
                        <p class="destinations-text">Join a team that values passion, integrity and growth.</p>
                        <div class="journey-btn-area">
                            <a href="/our-team" class="common-btn-area ">Explore More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>`;

export default function JourneySectionArea() {
  return <StaticHtml html={html} />;
}
