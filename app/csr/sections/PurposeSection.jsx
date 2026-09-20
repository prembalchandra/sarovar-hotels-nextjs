"use client";

import { useEffect, useRef } from "react";

const impactStats = [
  {
    target: 1000000,
    format: "million",
    className: "purpose-card-1",
    lines: ["Lives Positively", "Impacted"],
  },
  {
    target: 250,
    className: "purpose-card-2",
    lines: ["CSR Initiatives", "Supported"],
  },
  {
    target: 150,
    className: "purpose-card-3",
    lines: ["Communities", "Reached"],
  },
  {
    target: 149,
    className: "purpose-card-4",
    lines: ["Hotels", "Contributing"],
  },
  {
    target: 10000,
    className: "purpose-card-5",
    lines: ["Trees", "Planted"],
  },
];

export default function PurposeSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const counters = section.querySelectorAll(".counter");

    const formatNumber = (value, format) => {
      if (format === "million") {
        return `${(value / 1000000).toFixed(1)}M+`;
      }

      return value.toLocaleString("en-IN") + "+";
    };

    const animateCounter = (counter) => {
      const target = Number(counter.dataset.target);
      const format = counter.dataset.format;

      const duration = 1800;
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Smooth ease-out animation
        const easedProgress =
          1 - Math.pow(1 - progress, 3);

        const currentValue = Math.floor(
          easedProgress * target
        );

        counter.textContent = formatNumber(
          currentValue,
          format
        );

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = formatNumber(
            target,
            format
          );
        }
      };

      requestAnimationFrame(updateCounter);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            counters.forEach((counter) => {
              if (counter.dataset.animated === "true") return;

              counter.dataset.animated = "true";
              animateCounter(counter);
            });

            observer.unobserve(section);
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      className="purpose-section"
      ref={sectionRef}
    >
      <div className="srcn-container">
        <div className="purpose-container">
          <div className="purpose-heading">
            <h2>Our Impact at a Glance</h2>
          </div>
          <div className="purpose-counter-grid1">

            {impactStats.map((item) => (
              <div
                className={`purpose-card ${item.className}`}
                key={item.target}
              >
                <h3
                  className="counter"
                  data-target={item.target}
                  data-format={item.format || ""}
                >
                  0
                </h3>

                <p>
                  {item.lines[0]}
                  <br />
                  {item.lines[1]}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}