import StaticHtml from "@/components/Common/StaticHtml";

const html = `<section class="people-behind-section">
        <div class="srcn-container">
            <div class="people-behind-container">
                <div class="people-behind-content">
                    <span class="people-behind-small-title destinations-kicker">
                        OUR PEOPLE
                    </span>
                    <h2 class="destinations-title">
                        The People Behind <br>
                        the Experience
                    </h2>
                    <div class="people-behind-title">
                        <p class="stay-content-tilte">
                            A great hotel is more than its rooms, restaurants and facilities.
                            It is the people who welcome you, anticipate your needs and make
                            every interaction feel special.
                        </p>
                        <p class="stay-content-tilte">
                            At Sarovar, our people bring together experience, energy,
                            diversity and a shared passion for hospitality.
                        </p>
                    </div>
                </div>
                <div class="people-behind-gallery">
                    <div class="people-behind-img-card">
                        <img src="/assets/images/people-behind-img1.png" alt="people-behind-img">
                    </div>
                    <div class="people-behind-img-card people-behind-img-card2">
                         <img src="/assets/images/people-behind-im2.png" alt="people-behind-img">
                    </div>
                    <div class="people-behind-img-card">
                          <img src="/assets/images/people-behind-img3.png" alt="people-behind-img">
                    </div>
                </div>
            </div>
        </div>
    </section>`;

export default function PeopleBehindSection() {
  return <StaticHtml html={html} />;
}
