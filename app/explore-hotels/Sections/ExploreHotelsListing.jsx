"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getCityBySlug, getHotelsByCitySlug } from "@/data/cityHotelData";

const hotels = [
  {
    title: "Hotels in Hills",
    image: "/assets/images/hotels-in-hills.png",
    state: "Himachal Pradesh",
    city: "Shimla",
    accommodation: "Resort",
    amenities: "Spa",
    count: 3,
  },
  {
    title: "Hotels on Beaches",
    image: "/assets/images/hotels-in-beaches.png",
    state: "Goa",
    city: "Goa",
    accommodation: "Resort",
    amenities: "Pool",
    count: 3,
  },
  {
    title: "Pilgrimage Hotels",
    image: "/assets/images/hotels-in-pilgrimages.png",
    state: "Uttar Pradesh",
    city: "Ayodhya",
    accommodation: "Hotel",
    amenities: "Restaurant",
    count: 3,
  },
  {
    title: "Weekend Getaway Hotels",
    image: "/assets/images/weekend-getaway-hotels.png",
    state: "Maharashtra",
    city: "Mumbai",
    accommodation: "Hotel",
    amenities: "Pool",
    count: 3,
  },
  {
    title: "Wedding Hotels",
    image: "/assets/images/wedding-hotels.png",
    state: "Rajasthan",
    city: "Jaipur",
    accommodation: "Banquet",
    amenities: "Banquet",
    count: 3,
  },
  {
    title: "Couple Friendly Hotels",
    image: "/assets/images/wonder-banner-img.jpg",
    state: "Uttarakhand",
    city: "Rishikesh",
    accommodation: "Resort",
    amenities: "Spa",
    count: 3,
  },
  {
    title: "Kid Friendly Hotels",
    image: "/assets/images/leisure-hotels-card1.png",
    state: "Kerala",
    city: "Kochi",
    accommodation: "Resort",
    amenities: "Pool",
    count: 3,
  },
  {
    title: "Luxury Hotels",
    image: "/assets/images/sarovar-hotels-banner.png",
    state: "Delhi",
    city: "New Delhi",
    accommodation: "Hotel",
    amenities: "Spa",
    count: 3,
  },
  {
    title: "Business Hotels",
    image: "/assets/images/conference-hotels.png",
    state: "Karnataka",
    city: "Bengaluru",
    accommodation: "Hotel",
    amenities: "Conference",
    count: 3,
  },
  {
    title: "Heritage Hotels",
    image: "/assets/images/our-philosophy-img.jpg",
    state: "Rajasthan",
    city: "Udaipur",
    accommodation: "Hotel",
    amenities: "Restaurant",
    count: 2,
  },
  {
    title: "Airport Hotels",
    image: "/assets/images/sarovar-premiere-rishikesh.png",
    state: "Maharashtra",
    city: "Pune",
    accommodation: "Hotel",
    amenities: "Conference",
    count: 4,
  },
  {
    title: "Conference Hotels",
    image: "/assets/images/metting-boardroom.png",
    state: "Telangana",
    city: "Hyderabad",
    accommodation: "Hotel",
    amenities: "Conference",
    count: 5,
  },
  {
    title: "Nature Resorts",
    image: "/assets/images/nature-tropical-video.png",
    state: "Kerala",
    city: "Munnar",
    accommodation: "Resort",
    amenities: "Spa",
    count: 2,
  },
  {
    title: "City Hotels",
    image: "/assets/images/media-download-center1.jpg",
    state: "Gujarat",
    city: "Ahmedabad",
    accommodation: "Hotel",
    amenities: "Restaurant",
    count: 6,
  },
  {
    title: "Family Hotels",
    image: "/assets/images/leisure-hotels-card2.png",
    state: "Tamil Nadu",
    city: "Chennai",
    accommodation: "Hotel",
    amenities: "Pool",
    count: 4,
  },
  {
    title: "Corporate Hotels",
    image: "/assets/images/conference-blog1.png",
    state: "West Bengal",
    city: "Kolkata",
    accommodation: "Hotel",
    amenities: "Conference",
    count: 4,
  },
  {
    title: "Wellness Stays",
    image: "/assets/images/sustainability-card-hotel1.png",
    state: "Uttarakhand",
    city: "Haridwar",
    accommodation: "Resort",
    amenities: "Spa",
    count: 2,
  },
  {
    title: "Dining Hotels",
    image: "/assets/images/magical-beaches-card-img.png",
    state: "Punjab",
    city: "Amritsar",
    accommodation: "Hotel",
    amenities: "Restaurant",
    count: 3,
  },
];

const citiesByState = {
  "Andaman and Nicobar Islands": ["Port Blair"],
  "Andhra Pradesh": ["Amaravati", "Tirupati", "Vijayawada", "Visakhapatnam"],
  "Arunachal Pradesh": ["Itanagar", "Tawang", "Ziro"],
  Assam: ["Dibrugarh", "Guwahati", "Jorhat", "Silchar"],
  Bihar: ["Bodh Gaya", "Gaya", "Patna"],
  Chandigarh: ["Chandigarh"],
  Chhattisgarh: ["Bhilai", "Bilaspur", "Raipur"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Diu", "Silvassa"],
  Delhi: ["Delhi", "New Delhi"],
  Goa: ["Goa", "Madgaon", "Panaji", "Vasco da Gama"],
  Gujarat: ["Ahmedabad", "Gandhinagar", "Rajkot", "Surat", "Vadodara"],
  Haryana: ["Faridabad", "Gurugram", "Hisar", "Karnal", "Panipat"],
  "Himachal Pradesh": ["Dharamshala", "Kasauli", "Manali", "Shimla", "Solan"],
  "Jammu and Kashmir": ["Gulmarg", "Jammu", "Srinagar"],
  Jharkhand: ["Bokaro", "Dhanbad", "Jamshedpur", "Ranchi"],
  Karnataka: ["Bengaluru", "Coorg", "Mangaluru", "Mysuru"],
  Kerala: ["Kochi", "Kovalam", "Kozhikode", "Munnar", "Thiruvananthapuram"],
  Ladakh: ["Kargil", "Leh"],
  Lakshadweep: ["Agatti", "Kavaratti"],
  "Madhya Pradesh": ["Bhopal", "Gwalior", "Indore", "Jabalpur", "Ujjain"],
  Maharashtra: ["Aurangabad", "Mumbai", "Nagpur", "Nashik", "Pune", "Thane"],
  Manipur: ["Imphal"],
  Meghalaya: ["Cherrapunji", "Shillong"],
  Mizoram: ["Aizawl"],
  Nagaland: ["Dimapur", "Kohima"],
  Odisha: ["Bhubaneswar", "Cuttack", "Puri", "Rourkela"],
  Puducherry: ["Puducherry"],
  Punjab: ["Amritsar", "Jalandhar", "Ludhiana", "Patiala"],
  Rajasthan: ["Ajmer", "Jaipur", "Jodhpur", "Udaipur"],
  Sikkim: ["Gangtok", "Pelling"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Ooty"],
  Telangana: ["Hyderabad", "Secunderabad", "Warangal"],
  Tripura: ["Agartala"],
  "Uttar Pradesh": ["Agra", "Ayodhya", "Lucknow", "Noida", "Varanasi"],
  Uttarakhand: ["Dehradun", "Haridwar", "Mussoorie", "Nainital", "Rishikesh"],
  "West Bengal": ["Darjeeling", "Durgapur", "Kolkata", "Siliguri"],
};

const states = ["All State", ...Object.keys(citiesByState)];

const allCities = [
  "All City",
  ...new Set(Object.values(citiesByState).flat().sort((a, b) => a.localeCompare(b))),
];

const pageSize = 9;

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function HotelsListing() {
  const searchParams = useSearchParams();
  const citySlug = searchParams.get("city");
  const [state, setState] = useState("All State");
  const [city, setCity] = useState("All City");
  const [sort, setSort] = useState("Recommended");
  const [accommodation, setAccommodation] = useState("Any");
  const [amenities, setAmenities] = useState("Any");
  const [page, setPage] = useState(1);

  const cities = useMemo(() => {
    if (state === "All State") return allCities;
    return ["All City", ...(citiesByState[state] || [])];
  }, [state]);

  const filteredHotels = useMemo(() => {
    const results = hotels
      .filter((hotel) => state === "All State" || hotel.state === state)
      .filter((hotel) => city === "All City" || hotel.city === city)
      .filter((hotel) => accommodation === "Any" || hotel.accommodation === accommodation)
      .filter((hotel) => amenities === "Any" || hotel.amenities === amenities);

    if (sort === "A to Z") {
      return [...results].sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sort === "Hotels Count") {
      return [...results].sort((a, b) => b.count - a.count);
    }

    return results;
  }, [state, city, sort, accommodation, amenities]);

  const totalPages = Math.max(1, Math.ceil(filteredHotels.length / pageSize));
  const visibleHotels = filteredHotels.slice((page - 1) * pageSize, page * pageSize);

  const updateState = (value) => {
    setState(value);
    setCity("All City");
    setPage(1);
  };

  const updateFilter = (setter) => (event) => {
    setter(event.target.value);
    setPage(1);
  };

  if (citySlug) {
    const selectedCity = getCityBySlug(citySlug);
    const cityHotels = getHotelsByCitySlug(citySlug);

    return (
      <section className="city-hotels-section">
        <div className="srcn-container city-hotels-container">
          <div className="city-hotels-grid">
            {cityHotels.map((hotel) => (
              <article className="city-hotel-card" key={hotel.slug}>
                <a href={`/hotels/${hotel.slug}`}>
                  <div className="city-hotel-image">
                    <img src={hotel.image} alt={hotel.title} />
                  </div>
                  <div className="city-hotel-body">
                    <span>{hotel.type}</span>
                    <h3>{hotel.title}</h3>
                    <p>{hotel.address}</p>
                    <div className="city-hotel-meta">
                      <strong>Rs. {hotel.price.toLocaleString("en-IN")}</strong>
                      <small>per night</small>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>

          {cityHotels.length === 0 ? (
            <p className="hotel-preferences-empty">No hotels found for this city.</p>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="hotel-preferences-section">
      <div className="srcn-container hotel-preferences-container">
        <div className="hotel-preferences-heading">
          <span className="hotel-preferences-kicker destinations-kicker">Find your perfect stay</span>
          <h2 className="dest-title destinations-title">Browse Hotels by Your Preferences</h2>
          <p>Showing {filteredHotels.length} Hotels</p>
        </div>

        <div className="hotel-filter-bar" aria-label="Hotel filters">
          <label>
            State
            <select value={state} onChange={(event) => updateState(event.target.value)}>
              {states.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            City
            <select value={city} onChange={updateFilter(setCity)}>
              {cities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            Sort By
            <select value={sort} onChange={updateFilter(setSort)}>
              <option>Recommended</option>
              <option>A to Z</option>
              <option>Hotels Count</option>
            </select>
          </label>

          <label>
            Accommodation
            <select value={accommodation} onChange={updateFilter(setAccommodation)}>
              <option>Any</option>
              <option>Hotel</option>
              <option>Resort</option>
              <option>Banquet</option>
            </select>
          </label>

          <label>
            Amenities
            <select value={amenities} onChange={updateFilter(setAmenities)}>
              <option>Any</option>
              <option>Banquet</option>
              <option>Conference</option>
              <option>Pool</option>
              <option>Restaurant</option>
              <option>Spa</option>
            </select>
          </label>
        </div>

        <div className=" explore-india-grid">
          {visibleHotels.map((hotel) => (
            <article className="explore-india-card" key={`${hotel.title}-${hotel.city}`}>
              <a href={`/hotels/${slugify(hotel.title)}`} aria-label={hotel.title} className="explore-card-hotel-card">
              
                 <img src={hotel.image} alt={hotel.title} />
              
                <span className="explore-card-hotel-overlay" />
                <div className="discover-card-content">
                  <h3>{hotel.title}</h3>
                  <div className="discover-icon">
                    <img
                      
                      src="/assets/images/icon/hotels-icon.png"
                      alt="Hotels"
                    />
                   <span> {hotel.count} Hotels</span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>

        {visibleHotels.length === 0 ? (
          <p className="hotel-preferences-empty">No hotels found for the selected filters.</p>
        ) : null}

        <div className="hotel-preferences-pagination " aria-label="Hotel pagination">
          <button type="button" onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>
           <i className="fa-solid fa-chevron-left"></i>
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((item) => (
            <button
              type="button"
              className={item === page ? "active" : ""}
              key={item}
              onClick={() => setPage(item)}
            >
              {item}
            </button>
          ))}
          <button type="button" onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}>
          <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
}
