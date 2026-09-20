"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Grid } from "swiper/modules";

import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";

const regionalSales = [
  {
    title: "Arshit Srivastava | Sales Manager | Sarovar Hotels",
    person: "Lucknow",
    location:
      "6, Shahnaj Road, Hazratganj, Lucknow, Uttar Pradesh 226001",
    phone: "Tel no: +91 522 405 5000",
    mobile: "Mobile: +91 76 6838 8117",
    email: "lucknow.sales@sarovarhotels.com",
  },
  {
    title: "Abhishek Tiwari | Sales Manager - Regional Sales Office",
    person: "Indore",
    location:
      "Sarovar Hotels Pvt. Ltd | 542, MG Road Regal Square Indore MP - 452001",
    phone: "Mobile: +91 99 8113 5191",
    mobile: "",
    email: "Indore.sales@sarovarhotels.com",
  },
  {
    title: "Aniket Kulkarni | Assistant Manager Sales",
    person: "Pune",
    location:
      "The Hive - Bundgarden Road, Raja Bhadur Mill Rd, Sangamwadi Pune, Maharashtra - 411001",
    phone: "Mobile: +91 99 6061 1411",
    mobile: "",
    email: "aniket@sarovarhotels.com",
  },
  {
    title: "Ahmedabad",
    person: "Regional Sales Office",
    location:
      "No. 14, 1st Floor, Raj Patna Complex, Opp. AMC Multi level Parking Complex, Nr. Navrangpura Bus Stand, Ahmedabad - 380 009",
    phone: "Tel no: +91-79-26425929",
    mobile: "Fax: +91-79-26408042",
    email: "ahmedabad.sales@sarovarhotels.com",
  },
  {
    title: "Bangalore",
    person: "Regional Sales Office",
    location:
      "Sarovar Hotels Pvt Ltd, #18, Novel MSR Park, Sy No: 93/9, Arthur Main Road, Munkelonukal, Marathalli, Bangalore - 560 037",
    phone: "Tel no: +91-80-41135344 / 5588 / 5599",
    mobile: "Fax: +91-80-2527 1939",
    email: "bangalore.sales@sarovarhotels.com",
  },
  {
    title: "Chennai",
    person: "Regional Sales Office, Chennai",
    location:
      "WAFIS, No.145, New 2, Rajkammal Pinnacle Building, 8th Floor, Opp. to The Park Hotel, Thousand Lights West, Nungambakkam, Chennai, Tamil Nadu - 600 034",
    phone: "Tel no: +91-44-28255666",
    mobile: "",
    email: "chennai.sales@sarovarhotels.com",
  },

  // Additional cards
  {
    title: "Delhi",
    person: "Regional Sales Office",
    location:
      "6, Bhagwan Dass Road, New Delhi - 110001",
    phone: "Tel no: +91 11 2341 5000",
    mobile: "Mobile: +91 98108 81117",
    email: "sales.delhi@sarovarhotels.com",
  },
  {
    title: "Hyderabad",
    person: "Regional Sales Office",
    location:
      "Sarovar Hotels Regional Sales Office, Hyderabad, Telangana",
    phone: "Tel no: +91 40 0000 0000",
    mobile: "Mobile: +91 90000 00000",
    email: "hyderabad.sales@sarovarhotels.com",
  },
  {
    title: "Jaipur",
    person: "Regional Sales Office",
    location:
      "Jaipur Regional Sales Office, Rajasthan",
    phone: "Tel no: +91 141 000 0000",
    mobile: "Mobile: +91 90000 00000",
    email: "jaipur.sales@sarovarhotels.com",
  },
  {
    title: "Goa",
    person: "Regional Sales Office",
    location:
      "Goa Regional Sales Office, Goa",
    phone: "Tel no: +91 832 000 0000",
    mobile: "Mobile: +91 90000 00000",
    email: "goa.sales@sarovarhotels.com",
  },
  {
    title: "Kolkata",
    person: "Regional Sales Office",
    location:
      "Kolkata Regional Sales Office, West Bengal",
    phone: "Tel no: +91 33 0000 0000",
    mobile: "Mobile: +91 90000 00000",
    email: "kolkata.sales@sarovarhotels.com",
  },
  {
    title: "Mumbai",
    person: "Regional Sales Office",
    location:
      "Mumbai Regional Sales Office, Maharashtra",
    phone: "Tel no: +91 22 0000 0000",
    mobile: "Mobile: +91 90000 00000",
    email: "mumbai.sales@sarovarhotels.com",
  },
];

export default function RegionalSales() {
  return (
    <section className="regional-sales-section">
      <div className="srcn-container">
        <div className="contact-section-head">
          <span className=" destinations-kicker">
            Sales Network
          </span>

          <h2 className="destinations-title">Regional Sales Offices</h2>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Grid, Pagination, Autoplay]}
          className="regional-sales-slider"

          slidesPerView={3}
          spaceBetween={24}

          grid={{
            rows: 2,
            fill: "row",
          }}

          loop={false}

          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}

          pagination={{
            el: ".regional-sales-pagination",
            clickable: true,
          }}

          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 15,
              grid: {
                rows: 1,
              },
            },

            576: {
              slidesPerView: 1,
              spaceBetween: 18,
              grid: {
                rows: 1,
              },
            },

            768: {
              slidesPerView: 2,
              spaceBetween: 20,
              grid: {
                rows: 2,
              },
            },

            992: {
              slidesPerView: 3,
              spaceBetween: 24,
              grid: {
                rows: 2,
              },
            },
          }}
        >
          {regionalSales.map((office, index) => (
            <SwiperSlide key={index}>
              <article className="regional-sales-card">
                <div className="regional-sales-heading">
                  <h3>{office.title}</h3>

                  <p>
                    {office.person}
                  </p>
                </div>
                <ul className="regional-sales-details">
                  <li>
                    <span className="regional-sales-icon">
                      <img
                        src="/assets/images/icon/location-icon-img.png"
                        alt=""
                      />
                    </span>
                    <span>
                      {office.location}
                    </span>
                  </li>
                  {office.phone && (
                    <li>
                      <span className="regional-sales-icon">
                        <img
                          src="/assets/images/icon/phone-icon-img.png"
                          alt=""
                        />
                      </span>
                      <span>
                        {office.phone}
                      </span>
                    </li>
                  )}
                  {office.mobile && (
                    <li>
                      <span className="regional-sales-icon">
                        <img
                            src="/assets/images/icon/phone-icon-img.png"
                          alt=""
                        />
                      </span>

                      <span>
                        {office.mobile}
                      </span>
                    </li>
                  )}
                  <li>
                    <span className="regional-sales-icon">
                      <img
                        src="/assets/images/icon/email-icon-img.png"
                        alt=""
                      />
                    </span>

                    <span>
                      {office.email}
                    </span>
                  </li>

                </ul>
                <a
                  href={`mailto:${office.email}`}
                  className="regional-sales-btn  common-btn-area"
                >
                  VISIT US
                </a>

              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="regional-sales-pagination"></div>

      </div>
    </section>
  );
}