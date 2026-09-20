import { notFound } from "next/navigation";
import Link from "next/link";
import { pressReleases, getPressReleaseBySlug } from "@/data/pressReleaseData";

export function generateStaticParams() {
  return pressReleases.map((pr) => ({
    slug: pr.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pr = getPressReleaseBySlug(slug);

  if (!pr) {
    return {
      title: "Press Release - Sarovar Hotels",
      description: "Sarovar Hotels media press releases.",
    };
  }

  return {
    title: `${pr.title} | Sarovar Hotels Media`,
    description: pr.introBody,
  };
}

export default async function PressReleaseDetailPage({ params }) {
  const { slug } = await params;
  const pr = getPressReleaseBySlug(slug);

  if (!pr) {
    notFound();
  }

  const relatedReleases = pressReleases.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <article className="press-release-detail-page" style={{ padding: "3rem 0 5rem 0", background: "#fafafa" }}>
      <div className="srcn-container" style={{ maxWidth: "1000px", margin: "0 auto" }}>
        {/* Back Link */}
        <div style={{ marginBottom: "1.5rem" }}>
          <Link
            href="/media-press-releases"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#c84228",
              fontWeight: "600",
              fontSize: "0.9rem",
              textDecoration: "none",
            }}
          >
            <i className="fa fa-arrow-left"></i> Back to Press Releases
          </Link>
        </div>

        {/* Header Badge & Title */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <span
            style={{
              display: "inline-block",
              padding: "6px 16px",
              borderRadius: "20px",
              background: "#1a202c",
              color: "#ffffff",
              fontSize: "0.75rem",
              fontWeight: "700",
              letterSpacing: "1px",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {pr.category}
          </span>
          <h1
            style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              color: "#111827",
              lineHeight: "1.25",
              marginBottom: "1rem",
            }}
          >
            {pr.title}
          </h1>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "20px",
              color: "#6b7280",
              fontSize: "0.88rem",
            }}
          >
            <span>
              <i className="fa fa-map-marker" style={{ color: "#c84228", marginRight: "6px" }}></i>
              {pr.location}
            </span>
            <span>•</span>
            <span>
              <i className="fa fa-calendar" style={{ color: "#c84228", marginRight: "6px" }}></i>
              {pr.date}
            </span>
            <span>•</span>
            <span>
              <i className="fa fa-clock-o" style={{ color: "#c84228", marginRight: "6px" }}></i>
              {pr.readTime}
            </span>
          </div>
        </div>

        {/* Featured Hero Image */}
        <div
          style={{
            width: "100%",
            height: "450px",
            borderRadius: "16px",
            overflow: "hidden",
            marginBottom: "3rem",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={pr.image}
            alt={pr.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Article Body Content */}
        <div
          style={{
            background: "#ffffff",
            padding: "2.5rem 3rem",
            borderRadius: "16px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
            marginBottom: "4rem",
          }}
        >
          <h2 style={{ fontSize: "1.6rem", fontWeight: "700", color: "#1f2937", marginBottom: "1.25rem" }}>
            {pr.introTitle}
          </h2>
          <p style={{ fontSize: "1.05rem", color: "#4b5563", lineHeight: "1.8", marginBottom: "2rem" }}>
            {pr.introBody}
          </p>

          {pr.sections.map((section, idx) => (
            <div key={idx} style={{ marginBottom: "2.5rem" }}>
              <h3 style={{ fontSize: "1.35rem", fontWeight: "600", color: "#111827", marginBottom: "1rem" }}>
                {section.heading}
              </h3>
              <p style={{ fontSize: "1rem", color: "#4b5563", lineHeight: "1.8", marginBottom: "1.5rem" }}>
                {section.body}
              </p>

              {section.amenitiesList && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "1rem",
                    background: "#f9fafb",
                    padding: "1.5rem",
                    borderRadius: "12px",
                    border: "1px solid #f3f4f6",
                    margin: "1.5rem 0",
                  }}
                >
                  {section.amenitiesList.map((item, index) => (
                    <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px", color: "#374151" }}>
                      <i className="fa fa-check" style={{ color: "#c84228", fontWeight: "bold" }}></i>
                      <span style={{ fontWeight: "500", fontSize: "0.95rem" }}>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {section.attractions && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "1.5rem",
                    marginTop: "1.5rem",
                  }}
                >
                  {section.attractions.map((att, aIdx) => (
                    <div
                      key={aIdx}
                      style={{
                        borderRadius: "12px",
                        overflow: "hidden",
                        background: "#ffffff",
                        border: "1px solid #e5e7eb",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ height: "140px", overflow: "hidden" }}>
                        <img
                          src={att.image}
                          alt={att.name}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      </div>
                      <div style={{ padding: "0.75rem", fontWeight: "600", fontSize: "0.9rem", color: "#1f2937" }}>
                        {att.name}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Related Press Releases */}
        <div style={{ marginTop: "4rem" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <span style={{ fontSize: "0.82rem", fontWeight: "700", color: "#6b7280", letterSpacing: "1px" }}>
              EXPLORE
            </span>
            <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#111827", marginTop: "4px" }}>
              Related Press Releases
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.5rem",
            }}
          >
            {relatedReleases.map((item) => (
              <article
                key={item.slug}
                style={{
                  background: "#ffffff",
                  borderRadius: "14px",
                  overflow: "hidden",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
                  border: "1px solid #f3f4f6",
                  transition: "transform 0.2s ease, boxShadow 0.2s ease",
                }}
              >
                <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
                  <span
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      zIndex: "2",
                      background: "#1a202c",
                      color: "#ffffff",
                      fontSize: "0.65rem",
                      fontWeight: "700",
                      padding: "4px 10px",
                      borderRadius: "12px",
                    }}
                  >
                    {item.category}
                  </span>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: "1.25rem" }}>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: "700", color: "#111827", marginBottom: "0.5rem", lineHeight: "1.35" }}>
                    {item.title}
                  </h3>
                  <div style={{ fontSize: "0.8rem", color: "#9ca3af", marginBottom: "1rem" }}>
                    {item.date}
                  </div>
                  <Link
                    href={`/media-press-releases/${item.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      color: "#c84228",
                      fontWeight: "600",
                      fontSize: "0.88rem",
                      textDecoration: "none",
                    }}
                  >
                    <span>Read Release</span>
                    <i className="fa fa-arrow-right"></i>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
