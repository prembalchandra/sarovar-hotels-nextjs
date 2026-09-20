"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const diningLinks = [
  { href: "/dining", label: "Dining" },
  { href: "/experiences", label: "Experiences" },
  { href: "/our-offer", label: "Offers" },
  { href: "/weddings", label: "Weddings" },
  { href: "/meeting", label: "Meetings" },
  { href: "/hotels", label: "Hotels" },
  { href: "/sustainability", label: "Sustainability" },
];

const moreLinks = [
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/news-room", label: "News Room" },
  { href: "/csr", label: "CSR" },
  { href: "/partner", label: "Partner" },
  { href: "/careers", label: "Careers" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact-us", label: "Contact Us" },
];

const hotelBrandLogos = [
  { href: "/our-brands", src: "/assets/images/logo/sarovar-logo3.png", alt: "Sarovar Premiere" },
  { href: "/our-brands", src: "/assets/images/logo/sarovar-hot-logo.png", alt: "Sarovar Portico" },
  { href: "/our-brands", src: "/assets/images/logo/royal-tulip-logo.png", alt: "Royal Tulip" },
  { href: "/our-brands", src: "/assets/images/logo/tulip-inn-hotel-logo.png", alt: "Tulip Inn" },
  { href: "/our-brands", src: "/assets/images/logo/golden-tulip-logo.png", alt: "Golden Tulip" },
];

const findHotelLinks = [
  { href: "/hotels/hotels-in-hills", label: "Hotels in Hills" },
  { href: "/hotels/hotels-on-beaches", label: "Hotels in Beaches" },
  { href: "/hotels/pilgrimage-hotels", label: "Hotels in Pilgrimages" },
  { href: "/hotels?category=weekend-getaway-hotels", label: "Weekend Getaway Hotels" },
  { href: "/hotels?category=wedding-hotels", label: "Wedding Hotels" },
  { href: "/hotels?category=kid-friendly-hotels", label: "Kid Friendly Hotels" },
  { href: "/hotels?category=couple-friendly-hotels", label: "Couple-friendly Hotels" },
  { href: "/hotels?category=popular-wedding-destinations", label: "Popular Wedding Destinations" },
];

const meetingLinks = [
  { href: "/meeting", label: "Discover Sarovar Meetings" },
  { href: "/meeting", label: "Book a meeting space" },
];

const hotelDealLinks = [
  { href: "/our-offer", label: "Discover our deals" },
  { href: "/book-your-stay", label: "First time booking?" },
  { href: "/book-your-stay", label: "Book in advance" },
];

function Submenu({ getLinkClass, links, mega = false }) {
  return (
    <div className={`sarovar-hotels-submenu-area${mega ? " sarovar-hotels-mega-menu" : ""}`}>
      <ul className="sarovar-hotels-submenu-list">
        {links.map((link) => (
          <li className="sarovar-hotels-submenu" key={link.href}>
            <Link href={link.href} className={getLinkClass(link.href)}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HeaderMegaMenu({ getLinkClass }) {
  return (
    <div className="sarovar-hotels-submenu-area header-hotels-mega">
      <div className="header-hotels-mega-inner">
        <div className="header-hotels-mega-col header-hotels-brand-col">
          <h3 className="header-hotels-mega-title">Our Brands</h3>
          <p className="header-hotels-mega-label">Partner Brands & Groups</p>
          <div className="header-hotels-brand-grid">
            {hotelBrandLogos.map((brand) => (
              <Link href={brand.href} className="header-hotels-brand-link" key={brand.alt}>
                <img src={brand.src} alt={brand.alt} />
              </Link>
            ))}
          </div>
        </div>

        <div className="header-hotels-mega-col">
          <h3 className="header-hotels-mega-title">Find your Hotel</h3>
          <ul className="header-hotels-mega-list">
            {findHotelLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={getLinkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="header-hotels-mega-title header-hotels-mega-title-spaced">Meetings & Events</h3>
          <ul className="header-hotels-mega-list">
            {meetingLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={getLinkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="header-hotels-mega-col">
          <h3 className="header-hotels-mega-title">Hotel Deals</h3>
          <ul className="header-hotels-mega-list">
            {hotelDealLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={getLinkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();

  useEffect(() => {
    const togglerBtn = document.querySelector(".sarovar-hotels-toggler-btn");
    const navBox = document.querySelector(".header-col-conter");
    const menuItems = Array.from(document.querySelectorAll(".sarovar-hotels-menu-itme"));
    const mobileBreakpoint = 1200;

    if (!togglerBtn || !navBox) return undefined;

    menuItems.forEach((item) => {
      if (item.querySelector(".sarovar-hotels-submenu-area")) {
        item.classList.add("has-submenu");
      }
    });

    const isMobile = () => window.innerWidth <= mobileBreakpoint;
    const closeMenu = () => {
      navBox.classList.remove("active");
      togglerBtn.classList.remove("active");
      togglerBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      menuItems.forEach((item) => item.classList.remove("submenu-open"));
    };
    const toggleMenu = () => {
      const shouldOpen = !navBox.classList.contains("active");
      navBox.classList.toggle("active", shouldOpen);
      togglerBtn.classList.toggle("active", shouldOpen);
      togglerBtn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
      document.body.style.overflow = shouldOpen ? "hidden" : "";
      if (!shouldOpen) {
        menuItems.forEach((item) => item.classList.remove("submenu-open"));
      }
    };
    const resizeHandler = () => {
      if (!isMobile()) closeMenu();
    };
    const submenuHandlers = [];

    togglerBtn.addEventListener("click", toggleMenu);
    window.addEventListener("resize", resizeHandler);

    menuItems.forEach((item) => {
      if (!item.classList.contains("has-submenu")) return;
      const link = item.querySelector(".sarovar-hotels-menu-link");
      if (!link) return;
      const handler = (event) => {
        if (!isMobile()) return;
        event.preventDefault();
        const isOpen = item.classList.contains("submenu-open");
        menuItems.forEach((other) => {
          if (other !== item) other.classList.remove("submenu-open");
        });
        item.classList.toggle("submenu-open", !isOpen);
      };
      link.addEventListener("click", handler);
      submenuHandlers.push([link, handler]);
    });

    return () => {
      closeMenu();
      togglerBtn.removeEventListener("click", toggleMenu);
      window.removeEventListener("resize", resizeHandler);
      submenuHandlers.forEach(([link, handler]) => link.removeEventListener("click", handler));
    };
  }, [pathname]);

  const linkClass = (href) =>
    `sarovar-hotels-menu-link${pathname === href || pathname.startsWith(`${href}/`) ? " active" : ""}`;
  const submenuLinkClass = (href) =>
    `sarovar-hotels-submenu-link${pathname === href || pathname.startsWith(`${href}/`) ? " active" : ""}`;

  return (
    <header className="header-area">
      <div className="srcn-container">
        <div className="header-row">
          <div className="header-col-lift">
            <figure className="header-loog-area">
              <Link href="/" className="header-logo">
                <img src="/assets/images/logo/sarovar-logo.png" alt="sarovar logo" />
              </Link>
            </figure>
          </div>

          <div className="header-col-conter">
            <div className="sarovar-hotels-menu-box">
              <div className="phone-logo">
                <Link href="/" className="phone-header-logo">
                  <img src="/assets/images/logo/sarovar-logo.png" alt="sarovar logo" />
                </Link>
              </div>

              <nav className="sarovar-hotels-menu-nav">
                <ul className="sarovar-hotels-menu-list">
                  <li className="sarovar-hotels-menu-itme">
                    <Link href="/destinations" className={linkClass("/destinations")}>
                      Destinations
                    </Link>
                  </li>
                  <li className="sarovar-hotels-menu-itme sarovar-hotels-mega-item">
                    <Link href="/hotels" className={linkClass("/hotels")}>
                      Hotels
                    </Link>
                    <HeaderMegaMenu getLinkClass={submenuLinkClass} />
                  </li>
                  <li className="sarovar-hotels-menu-itme">
                    <Link href="/weddings" className={linkClass("/weddings")}>
                      Weddings
                    </Link>
                  </li>
                  <li className="sarovar-hotels-menu-itme">
                    <Link href="/meeting" className={linkClass("/meeting")}>
                      MICE
                    </Link>
                  </li>
                  <li className="sarovar-hotels-menu-itme">
                    <Link href="/our-offer" className={linkClass("/our-offer")}>
                      Deals
                    </Link>
                  </li>
                  <li className="sarovar-hotels-menu-itme">
                    <Link href="/experiences" className={linkClass("/experiences")}>
                      Experiences
                    </Link>
                  </li>
                  <li className="sarovar-hotels-menu-itme">
                    <Link href="/dining" className={linkClass("/dining")}>
                      Dining
                    </Link>
                    <Submenu links={diningLinks} getLinkClass={submenuLinkClass} />
                  </li>
                  <li className="sarovar-hotels-menu-itme">
                    <Link href="/rewards" className={linkClass("/rewards")}>
                      Rewards
                    </Link>
                  </li>
                  <li className="sarovar-hotels-menu-itme">
                    <Link href="/about" className={linkClass("/about")}>
                      More
                    </Link>
                    <Submenu links={moreLinks} getLinkClass={submenuLinkClass} mega />
                  </li>
                </ul>
              </nav>
            </div>
          </div>

          <div className="header-col-right">
            <div className="sarovar-hotels-booking-btn">
              <Link href="/book-your-stay" className="sarovar-hotels-btn common-btn-area">
                <img src="/assets/images/icon/calendar.svg" alt="calendar" />
                <span className="btn-text">Book Your Stay</span>
              </Link>
            </div>
            <div className="sarovar-hotels-toggler-area">
              <button
                type="button"
                className="sarovar-hotels-toggler-btn"
                aria-label="Toggle menu"
                aria-expanded="false"
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
