import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="about-philosophy-area">
        <div class="srcn-container">
            <div class="meetings-wrap">

                <div class="meetings-right">
                    <div class="meetings-image">
                        <img src="/assets/images/our-philosophy-img.jpg" alt="our-philosophy-img">
                    </div>
                </div>

                <div class="meetings-left">
                    <span class=" destinations-kicker">OUR PHILOSOPHY</span>
                    <h2 class="destinations-title">OUR PHILOSOPHY</h2>
                    <p class="stay-content-tilte">
                        At Sarovar Hotels, hospitality is more than service—it's an experience built on care, comfort,
                        and meaningful connections. Every interaction is designed to make our guests feel valued and at
                        home.
                    </p>
                    <div class="about-card-wrapper">
                        <div class="about-card">
                            <div class="about-card-icon">
                                <img src="/assets/images/icon/guest-first-icon.png" alt="Guest First">
                            </div>
                            <p>Guest<br>First</p>
                        </div>

                        <div class="about-card">
                            <div class="about-card-icon">
                                <img src="/assets/images/icon/heartfelt-service-icon.png" alt="Heartfelt Service">
                            </div>
                            <p>Heartfelt<br>Service</p>
                        </div>

                        <div class="about-card">
                            <div class="about-card-icon">
                                <img src="/assets/images/icon/local-connection-icon.png" alt="Local Connection">
                            </div>
                            <p>Local<br>Connection</p>
                        </div>

                        <div class="about-card">
                            <div class="about-card-icon">
                                <img src="/assets/images/icon/responsible-hospitality-icon.png"
                                    alt="Responsible Hospitality">
                            </div>
                            <p>Responsible<br>Hospitality</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>`;

export default function AboutPhilosophyArea() {
    return <StaticHtml html={html} />;
}
