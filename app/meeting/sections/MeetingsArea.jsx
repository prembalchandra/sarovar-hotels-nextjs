import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="meetings-area">
        <div class="srcn-container">
            <div class="meetings-wrap">
                <div class="meetings-left">
                    <span class=" destinations-kicker">Meetings</span>
                    <h2 class="destinations-title">Bring People Together.<br>Make Business Happen.</h2>
                    <p class="stay-content-tilte">
                        From intimate boardroom meetings to large-scale conferences, Sarovar
                        Hotels offer versatile venues, modern facilities and expert support for
                        every business occasion.
                    </p>
                    <div class="meetings-cards">
                        <div class="meetings-card">
                            <div class="meetings-card-icon">
                                <img src="/assets/images/icon/corporate-icon.png" alt="">
                            </div>
                            <p class="meetings-card-label">Corporate<br>Events</p>
                        </div>
                        <div class="meetings-card">
                            <div class="meetings-card-icon">
                                <img src="/assets/images/icon/conference-hall-icon.png" alt="">
                            </div>
                            <p class="meetings-card-label">Conference<br>Halls</p>
                        </div>
                        <div class="meetings-card">
                            <div class="meetings-card-icon">
                                <img src="/assets/images/icon/wedding-arch-icon.png" alt="">
                            </div>
                            <p class="meetings-card-label">Hybrid<br>Meetings</p>
                        </div>
                        <div class="meetings-card">
                            <div class="meetings-card-icon">
                                <img src="/assets/images/icon/responsible-hospitality-icon.png" alt="">
                            </div>
                            <p class="meetings-card-label">Business<br>Lunches</p>
                        </div>

                    </div>
                </div>
                <div class="meetings-right">
                    <div class="meetings-image">
                        <img src="/assets/images/metting-boardroom.png" alt="metting-boardroom">
                    </div>
                </div>

            </div>
        </div>
    </section>`;

export default function MeetingsArea() {
  return <StaticHtml html={html} />;
}
