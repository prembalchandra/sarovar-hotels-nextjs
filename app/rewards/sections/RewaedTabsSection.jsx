"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RewaedTabsSection() {
  const pathname = usePathname();

  const tabs = [
    {
      name: "Rewards",
      href: "/rewards",
      matchHrefs: ["/rewards", "/reward"],
    },
    {
      name: "Benefits",
      href: "/rewards-benefits",
      matchHrefs: ["/rewards-benefits", "/benefits"],
    },
    {
      name: "Earn",
      href: "/rewards-earn",
      matchHrefs: ["/rewards-earn"],
    },
    {
      name: "Redeem",
      href: "/rewards-redeem",
      matchHrefs: ["/rewards-redeem"],
    },
  ];

  return (
    <section className="about-tabs-section rewards-tabs-section">
      <div className="srcn-container">
        <div className="about-tabs">
          {tabs.map((tab) => {
            const isActive = tab.matchHrefs.includes(pathname);

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`about-tab ${isActive ? "active" : ""}`}
              >
                {tab.name}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}