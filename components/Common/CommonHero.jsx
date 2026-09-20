import Link from "next/link";

function renderTitle(title) {
  const lines = Array.isArray(title) ? title : String(title).split("\n");

  return lines.map((line, index) => (
    <span key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </span>
  ));
}

export default function CommonHero({
  actions,
  alt,
  className = "",
  description,
  eyebrow,
  image,
  primaryAction,
  title,
}) {
  const heroActions = actions || (primaryAction ? [primaryAction] : []);

  return (
    <section className={`brands-hero-area about-hero-area ${className}`.trim()}>
      <img src={image} alt={alt || eyebrow || title} className="brands-hero-bg" />
      <div className="brands-overlay" />
      <div className="srcn-container">
        <div className="brands-container">
          <div className="brands-hero-content">
            <div className="brands-content-wrapper">
              {eyebrow ? <span className="brands-sub-title">{eyebrow}</span> : null}
              <h1 className="commmon-headingh1">{renderTitle(title)}</h1>
              {description ? <p>{description}</p> : null}
              {heroActions.length ? (
                <div className="hero-actions journey-btn-area">
                  {heroActions.map((action, index) => (
                    <Link
                      href={action.href}
                      className={`hero-action common-btn-area ${action.variant === "secondary"
                          ? "hero-action-secondary"
                          : "hero-action-primary"
                        }`}
                      key={`${action.href}-${action.label}-${index}`}
                    >
                      <span className="hero-action-label">
                        {action.label}
                      </span>

                      <span className="arrow-btn">
                        <i className="fa fa-arrow-up"></i>
                      </span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
