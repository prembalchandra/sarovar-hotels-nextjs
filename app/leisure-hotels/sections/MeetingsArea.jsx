import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="meetings-area">
        <div class="srcn-container">
            <div class="meetings-wrap">
                <div class="meetings-left">
                    <span class=" destinations-kicker">About Leisure</span>
                    <h2 class="destinations-title">Escape Into Something Beautiful</h2>
                    <p class="stay-content-tilte">
                        From peaceful mountain retreats and vibrant city escapes to relaxing resort getaways, discover
                        hotels designed to help you slow down, reconnect, and make every moment count.
                    </p>
                    <p class="stay-content-tilte">

                        Whether you're planning a weekend getaway, a family holiday, or a quiet escape, find the perfect
                        place to relax and experience more.
                    </p>

                </div>
                <div class="meetings-right">
                    <div class="meetings-image">
                        <img src="/assets/images/escape-Into-about-img.png"
                            alt="escape-Into-about-img">
                    </div>
                </div>

            </div>

        </div>
    </section>`;

export default function MeetingsArea() {
  return <StaticHtml html={html} />;
}
