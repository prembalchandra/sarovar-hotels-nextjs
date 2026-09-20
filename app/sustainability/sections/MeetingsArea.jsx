export default function MeetingsArea() {
  return (
    <section className="meetings-area">
      <div className="srcn-container">
        <div className="meetings-wrap">
          <div className="meetings-left">
            <span className="destinations-kicker">
              About SUSTAINABILITY
            </span>

            <h2 className="destinations-title">
              Hospitality with Purpose
            </h2>

            <p className="stay-content-tilte">
              For over two decades, Sarovar Hotels has embraced responsible
              hospitality by integrating sustainable practices into every
              aspect of our operations. We believe that exceptional guest
              experiences and environmental responsibility go hand in hand.
            </p>

            <p className="stay-content-tilte">
              Across our hotels, we focus on conserving natural resources,
              reducing our environmental footprint, supporting local
              communities and creating workplaces where people thrive. Every
              initiative reflects our commitment to a more sustainable future.
            </p>
          </div>

          <div className="meetings-right">
            <div className="meetings-image">
              <img
                src="/assets/images/sustainability-img.png"
                alt="Sustainability at Sarovar Hotels"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}