import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="meetings-area">
        <div class="srcn-container">
            <div class="meetings-wrap">
                <div class="meetings-left">
                    <span class="destinations-kicker">GUEST INFORMATION</span>
                    <h2 class="destinations-title">Your privacy matters</h2>
                    <p class="stay-content-tilte">This page provides a dedicated privacy destination for website visitors. Replace this placeholder copy with the approved legal privacy policy content when available.</p>
                    <p class="stay-content-tilte">For reservation support, contact the Sarovar customer care team using the details in the footer.</p>
                </div>
            </div>
        </div>
    </section>`;

export default function PrivacyContent() {
  return <StaticHtml html={html} />;
}
