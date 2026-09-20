import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="leadership-team-section-area meetings-area">
        <div class="srcn-container">
            <div class="destinations-head">
                <span class="destinations-kicker">Leadership Team</span>
                <h2 class="destinations-title">Guided by Experience. Driven by Passion.</h2>
                <p class="destinations-text">Experienced leaders driving excellence, innovation, and strategic growth.
                </p>
            </div>
            <div class="leadership-team-wrapper">
                <div class="leadership-team-grid" id="leadershipGrid">
                </div>
            </div>

            <div class="lt-modal" id="ltModal" role="dialog" aria-modal="true" aria-labelledby="ltModalName"
                aria-hidden="true">
                <div class="lt-modal-dialog">
                    <button type="button" class="lt-modal-close" id="ltModalClose" aria-label="Close">&times;</button>
                    <div class="lt-modal-body">
                        <div class="lt-modal-aside">
                            <img class="lt-modal-photo" id="ltModalPhoto" src="" alt="">
                            <div class="lt-modal-years" id="ltModalYears"></div>
                        </div>
                        <div class="lt-modal-main">
                            <h3 class="lt-modal-name" id="ltModalName"></h3>
                            <p class="lt-modal-title" id="ltModalTitle"></p>
                            <div class="lt-modal-bio" id="ltModalBio"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>`;

export default function LeadershipTeamSectionAreaMeetingsArea() {
  return <StaticHtml html={html} />;
}
