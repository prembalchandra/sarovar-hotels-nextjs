import Link from "next/link";

export default function JourneySectionCommon({
  subtitle = "",
  title = "",
  description = "",
  image = "",
  buttonText = "",
  buttonLink = "",
  className = "",
}) {
  return (
    <section className={`journey-section-area ${className}`.trim()}>
      <div className="srcn-container">
        <div
          className="journey-bg-img"
          style={{
            backgroundImage: `url(${image})`,
          }}
        >
          <div className="journey-content-area">
            <div className="journey-content">
              {subtitle && (
                <span className="journey-subtitle">
                  {subtitle}
                </span>
              )}
              {title && (
                <h2 className="destinations-title">
                  {title}
                </h2>
              )}
              {description && (
                <p className="destinations-text">
                  {description}
                </p>
              )}

              {buttonText && buttonLink && (
                <div className="sarovar-hotels-booking-btn">
                  <Link
                    href={buttonLink}
                    className="sarovar-hotels-btn common-btn-area"
                  >
                    <span className="hero-action-label">
                      {buttonText}
                    </span>

                    <span className="arrow-btn">
                      <i className="fa fa-arrow-up"></i>
                    </span>
                  </Link>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}