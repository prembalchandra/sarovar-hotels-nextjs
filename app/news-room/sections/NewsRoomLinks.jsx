import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="media-resources-section offers-section">
        <div class="srcn-container">
            <div class="media-resources-heading">
                <span class="destinations-kicker">MEDIA CENTRE</span>
                <h2 class="destinations-title media-resources-title">Find Sarovar media resources</h2>
            </div>
            <div class="journey-btn-area">
                <a href="/media-press-releases" class="sarovar-hotels-btn common-btn-area">Press Releases</a>
                <a href="/media-download-center" class="sarovar-hotels-btn common-btn-area">Download Center</a>
                <a href="/media-contacts" class="sarovar-hotels-btn common-btn-area">Media Contacts</a>
            </div>
        </div>
    </section>`;

export default function NewsRoomLinks() {
  return <StaticHtml html={html} />;
}
