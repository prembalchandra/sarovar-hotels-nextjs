import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="dining-features-strip">
    <div class="srcn-container">
        <div class="dining-features-bar">
            <div class="dining-feature-item">
                <div class="dining-feature-icon">
                    <img src="/assets/images/icon/cutlery0-icon-img.png" alt="Diverse Cuisines">
                </div>
                <div class="dining-feature-text">
                    <h4>Diverse Cuisines</h4>
                    <span>Flavours for Every Palate</span>
                </div>
            </div>
            <div class="dining-feature-divider"></div>
            <div class="dining-feature-item">
                <div class="dining-feature-icon">
                    <img src="/assets/images/icon/dinner-icon-img.png" alt="Signature Experiences">
                </div>
                <div class="dining-feature-text">
                    <h4>Signature Experiences</h4>
                    <span>Crafted Dining Experiences</span>
                </div>
            </div>
            <div class="dining-feature-divider"></div>
            <div class="dining-feature-item">
                <div class="dining-feature-icon">
                    <img src="/assets/images/icon/celebrate-icon.png" alt="700+ Restaurants">
                </div>
                <div class="dining-feature-text">
                    <h4>700+ Restaurants</h4>
                    <span>Gourmet Experiences Await</span>
                </div>
            </div>
            <div class="dining-feature-divider"></div>
            <div class="dining-feature-item">
                <div class="dining-feature-icon">
                    <img src="/assets/images/icon/customize-icon.png" alt="For Every Occasion">
                </div>
                <div class="dining-feature-text">
                    <h4>For Every Occasion</h4>
                    <span>Perfect for Every Occasion</span>
                </div>
            </div>
        </div>
    </div>
</section>`;

export default function DiningTabs() {
  return <StaticHtml html={html} />;
}
