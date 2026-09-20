export default function ReachOut() {
    const offices = [
        {
            label: "Corporate Office",
            title: "Sarovar Hotels Private Limited",
            address: "1101, 11th Floor, Tower B, World Trade Tower, Noida.",
            mapUrl:
                "https://www.google.com/maps/search/?api=1&query=World+Trade+Tower+Noida",
            phone: "+91 120 473 8300",
            phoneLink: "tel:+911204738300",
            email: "info@sarovarhotels.com",
            emailLink: "mailto:info@sarovarhotels.com",
        },
        {
            label: "Head Office",
            title: "Registered Office",
            address:
                "Registered business office, Sarovar Hotels Private Limited.",
            mapUrl:
                "https://www.google.com/maps/search/?api=1&query=Sarovar+Hotels+Private+Limited",
            phone: "+91 124 459 4000",
            phoneLink: "tel:+911244594000",
            email: "corporate@sarovarhotels.com",
            emailLink: "mailto:corporate@sarovarhotels.com",
        },
    ];

    return (
        <section className="contact-section">
            <div className="srcn-container contact-container">
                <div className="contact-reach-wrapper">
                    <div className="contact-office-grid">
                        {offices.map((office, index) => (
                            <article
                                className="contact-office-card "
                                key={index}
                            >
                                <div className="regional-sales-heading">
                                    <span className="contact-office-label">
                                        {office.label}
                                    </span>
                                    <h3>{office.title}</h3>
                                </div>
                                <ul className="contact-info-list regional-sales-details">
                                    <li>
                                        <span className="contact-icon regional-sales-icon">
                                            <img
                                                src="/assets/images/icon/location-icon-img.png"
                                                alt="Location"
                                            />
                                        </span>

                                        <a
                                            href={office.mapUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {office.address}
                                        </a>
                                    </li>
                                    <li>
                                        <span className="contact-icon regional-sales-icon">
                                            <img
                                                src="/assets/images/icon/phone-icon-img.png"
                                                alt="Phone"
                                            />
                                        </span>

                                        <a href={office.phoneLink}>
                                            {office.phone}
                                        </a>
                                    </li>
                                    <li>
                                        <span className="contact-icon regional-sales-icon">
                                            <img
                                                src="/assets/images/icon/email-icon-img.png"
                                                alt="Email"
                                            />
                                        </span>

                                        <a href={office.emailLink}>
                                            {office.email}
                                        </a>
                                    </li>

                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}