"use client";

const comparisonData = [
  {
    benefit: "Earn Reward Points on Stays & Dining",
    classic: true,
    gold: true,
    platinum: true,
  },
  {
    benefit: "Exclusive Member Discount Rates",
    classic: true,
    gold: true,
    platinum: true,
  },
  {
    benefit: "Complimentary High-Speed Wi-Fi",
    classic: true,
    gold: true,
    platinum: true,
  },
  {
    benefit: "Dining Privileges & Savings",
    classic: "10%",
    gold: "15%",
    platinum: "20%",
  },
  {
    benefit: "Early Check-in Privileges",
    classic: false,
    gold: true,
    platinum: true,
  },
  {
    benefit: "Late Check-out Privileges",
    classic: false,
    gold: true,
    platinum: true,
  },
  {
    benefit: "Complimentary Room Upgrades",
    classic: false,
    gold: true,
    platinum: true,
  },
  {
    benefit: "Bonus Points on Eligible Stays",
    classic: false,
    gold: "15%",
    platinum: "25%",
  },
  {
    benefit: "Welcome Amenity on Arrival",
    classic: false,
    gold: false,
    platinum: true,
  },
  {
    benefit: "Complimentary Daily Breakfast",
    classic: false,
    gold: false,
    platinum: true,
  },
  {
    benefit: "Dedicated Reservation Support",
    classic: false,
    gold: "Standard",
    platinum: "Priority",
  },
  {
    benefit: "Guaranteed Room Availability",
    classic: false,
    gold: false,
    platinum: true,
  },
];

export default function RewardsBenefitsComparison() {
  const renderCell = (value, theme) => {
    if (value === true) {
      return (
        <span className={`comp-check comp-check-${theme}`}>
       <i className="fa fa-check" aria-hidden="true"></i>
        </span>
      );
    }

    if (value === false) {
      return <span className="comp-dash">—</span>;
    }

    return (
      <span className={`comp-badge comp-badge-${theme}`}>
        {value}
      </span>
    );
  };

  return (
    <section className="rewards-comparison-section">
      <div className="srcn-container">
        <div className="rewards-comparison-heading">
          <span className="rewards-comparison-kicker destinations-kicker media-resources-eyebrow">
            DETAILED MEMBERSHIP BENEFITS
          </span>
          <h2 className="rewards-comparison-title destinations-title media-resources-title">
            Find The Membership That's Right For You
          </h2>
        </div>
        <div className="rewards-comparison-table-wrap">
          <table className="rewards-comparison-table">
            <thead>
              <tr>
                <th className="th-benefit">
                  Benefits
                </th>

                <th className="th-tier th-classic">
                  Classic
                </th>

                <th className="th-tier th-gold">
                  Gold
                </th>

                <th className="th-tier th-platinum">
                  Platinum
                </th>
              </tr>
            </thead>

            <tbody>
              {comparisonData.map((row, index) => (
                <tr
                  key={row.benefit}
                  className={index % 2 === 1 ? "row-alt" : ""}
                >
                  <td className="td-benefit">
                    {row.benefit}
                  </td>

                  <td className="td-val">
                    {renderCell(row.classic, "classic")}
                  </td>

                  <td className="td-val">
                    {renderCell(row.gold, "gold")}
                  </td>

                  <td className="td-val">
                    {renderCell(row.platinum, "platinum")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}