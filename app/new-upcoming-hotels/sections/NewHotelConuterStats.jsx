"use client";

import { useEffect, useRef, useState } from "react";

const statsData = [
  {
    id: 1,
    number: 149,
    label: "Hotels",
  },
  {
    id: 2,
    number: 87,
    label: "Destinations",
  },
  {
    id: 3,
    number: 12,
    label: "New Openings",
  },
  {
    id: 4,
    number: 20,
    label: "Coming Soon",
  },
];

function Counter({ target, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let animationFrame;
    const duration = 1800;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easeOut = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(easeOut * target);

      setCount(value);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [start, target]);

  return (
    <strong>
      {count}+
    </strong>
  );
}

export default function NewHotelConuterStats() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="wedding-stats about-tabs-section"
      id="wedding-stats"
    >
      <div className="srcn-container">
        <div className="wedding-stats-container">

          {statsData.map((stat) => (
            <div
              className="wedding-stat-item"
              key={stat.id}
            >
              <Counter
                target={stat.number}
                start={started}
              />

              <span>{stat.label}</span>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}