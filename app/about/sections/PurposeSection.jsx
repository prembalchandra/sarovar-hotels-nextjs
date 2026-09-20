import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="purpose-section">
        <div class="srcn-container">
            <div class="purpose-container">

                <div class="purpose-heading">
                    <span>OUR PURPOSE</span>
                    <h2>Guided by Values. Driven by Purpose.</h2>
                </div>

                <div class="purpose-card-grid">

                    <div class="purpose-card">
                        <h3>Our Vision</h3>
                        <p>
                            Setting new standards in hospitality across every destination.
                        </p>
                    </div>

                    <div class="purpose-card">
                        <h3>Our Mission</h3>
                        <p>
                            Delivering personalised hospitality with passion, care and innovation.
                        </p>
                    </div>

                    <div class="purpose-card">
                        <h3>Our Values</h3>
                        <p>
                            Respect, Excellence, Teamwork, and Care guide everything we do.
                        </p>
                    </div>
                    <div class="purpose-card">
                        <h3>Our Promise</h3>
                        <p>
                            Welcoming every guest with warmth, care and heartfelt hospitality.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    </section>`;

export default function PurposeSection() {
  return <StaticHtml html={html} />;
}
