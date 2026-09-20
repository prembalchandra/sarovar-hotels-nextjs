"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MediaTabsection() {
  const pathname = usePathname();

  const tabs = [
    {
      label: "Media",
      href: "/media",
    },
    {
      label: "Press Releases",
      href: "/media-press-releases",
    },
    {
      label: "Download Center",
      href: "/media-download-center",
    },
    {
      label: "Media Contacts",
      href: "/media-contacts",
    },
  ];

  return (
    <section className="about-tabs-section">
      <div className="srcn-container">
        <div className="about-tabs">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`about-tab ${isActive ? "active" : ""}`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}