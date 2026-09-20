import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="dining-promo-banner">
    <div class="dining-promo-overlay"></div>
    <div class="srcn-container">
        <div class="dining-promo-content">
            <div class="dining-promo-text">
                <h2>Enjoy exclusive savings on food<br>and beverages at<br>Sarovar Hotels.</h2>
                <p>Every meal, every moment is better with exclusive offers. Book your table now.</p>
                <div class="dining-promo-actions">
                    <a href="/our-offer" class="sarovar-hotels-btn common-btn-area">VIEW OFFERS</a>
                    <a href="/book-your-stay" class="sarovar-hotels-btn common-btn-area common-btn-light">BOOK A TABLE</a>
                </div>
            </div>
        </div>
    </div>
</section>`;

export default function DiningPromoBanner() {
  return <StaticHtml html={html} />;
}
