import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="about-tabs-section">
        <div class="srcn-container">
            <div class="about-tabs">
                <a href="/about" class="about-tab ">ABOUT US</a>

                <a href="/our-brands" class="about-tab ">OUR BRANDS</a>

                <a href="/our-team" class="about-tab active">OUR TEAM</a>
            </div>
        </div>
    </section>`;

export default function AboutTabsSection() {
  return <StaticHtml html={html} />;
}
