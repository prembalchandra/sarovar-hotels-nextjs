import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="meetings-area">
        <div class="srcn-container">
            <div class="meetings-wrap">
                <div class="meetings-left">
                    <span class=" destinations-kicker">OUR STORY</span>
                    <h2 class="destinations-title">A Journey of Passion and Purpose</h2>
                    <p class="stay-content-tilte">
                        Founded in 1990, Sarovar Hotels began with a simple vision—to create memorable hospitality
                        experiences built on warmth, comfort, and genuine service.
                    </p>
                    <p class="stay-content-tilte">

                        Today, we are one of India's leading hotel management companies with a strong presence across
                        business hubs, leisure destinations, pilgrimage cities, and emerging travel markets.
                    </p>

                    <div class="card-content-btn">

                        <a href="/weddings" class="explore-btn common-btn-area ">Speak to a Wedding Expert</a>
                    </div>
                </div>
                <div class="meetings-right">
                    <div class="meetings-image">
                        <img src="/assets/images/hospitality-management-student.jpg"
                            alt="hospitality-management-student">
                    </div>
                </div>

            </div>
            <div class="about-card-area">
                <div class="about-card-wraper-grid" id="discover-wraper-grid">
                    <article class="discover-wraper-card" data-category="premium">
                        <div class="discover-wraper-box">

                            <div class="discover-wraper-card__img">
                                <img src="/assets/images/sarovar-hotels-banner.png" alt="Sarovar Premiere property">
                            </div>
                            <div class="discover-wraper-card__body">
                                <h3 class="discover-wraper-card__name">1990</h3>
                                <p class="discover-wraper-card__desc">The beginning of our hospitality journey.</p>
                            </div>
                        </div>
                    </article>

                    <article class="discover-wraper-card" data-category="upscale">
                        <div class="discover-wraper-box">

                            <div class="discover-wraper-card__img">
                                <img src="/assets/images/sarovar-hotels-banner.png" alt="Sarovar Portico property">
                            </div>
                            <div class="discover-wraper-card__body">
                                <h3 class="discover-wraper-card__name">2000</h3>
                                <p class="discover-wraper-card__desc">Expanded across India with new destinations.</p>
                            </div>
                        </div>
                    </article>

                    <article class="discover-wraper-card" data-category="value">
                        <div class="discover-wraper-box">

                            <div class="discover-wraper-card__img">
                                <img src="/assets/images/sarovar-hotels-banner.png" alt="Hometel property">
                            </div>
                            <div class="discover-wraper-card__body">
                                <h3 class="discover-wraper-card__name">2010</h3>
                                <p class="discover-wraper-card__desc">Strengthened our presence through multiple hotel
                                    brands.</p>
                            </div>
                        </div>
                    </article>
                    <article class="discover-wraper-card" data-category="value">
                        <div class="discover-wraper-box">

                            <div class="discover-wraper-card__img">
                                <img src="/assets/images/sarovar-hotels-banner.png" alt="Hometel property">
                            </div>
                            <div class="discover-wraper-card__body">
                                <h3 class="discover-wraper-card__name">2020+</h3>
                                <p class="discover-wraper-card__desc">Responsibly expanding, one memorable stay at a
                                    time.</p>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    </section>`;

export default function MeetingsArea() {
  return <StaticHtml html={html} />;
}
