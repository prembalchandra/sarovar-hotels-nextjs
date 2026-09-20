const cityNames = [
  "Agra",
  "Chitwan",
  "Jalandhar",
  "Mathura- Vrindavan",
  "Rajkot",
  "Ahmedabad",
  "Dalhousie",
  "Jammu",
  "Morbi",
  "Ranchi",
  "Ajmer",
  "Dehradun",
  "Jhansi",
  "Mumbai",
  "Roorkee",
  "Alwar",
  "Deoghar",
  "Jim Corbett",
  "Mussoorie",
  "Saharanpur",
  "Amritsar",
  "Dibrugarh",
  "Jodhpur",
  "Mysore",
  "Sasan Gir",
  "Ayodhya",
  "Faridabad",
  "Junagadh",
  "Nairobi (Kenya)",
  "Secunderabad",
  "Baddi",
  "Gandhidham",
  "Kakinada",
  "Navi Mumbai",
  "Shimla - Mashobra",
  "Badrinath",
  "Ghaziabad- Vaishali",
  "Kampala (Uganda)",
  "New Delhi",
  "Shravasti",
  "Bangalore (Bengaluru)",
  "Goa",
  "Kathmandu (Nepal)",
  "Noida",
  "Siliguri",
  "Bhavnagar",
  "Gorakhpur",
  "Katra",
  "Orai",
  "Sindhudurg",
  "Bhimtal",
  "Gurgaon (Gurugram)",
  "Kochi",
  "Pahalgam",
  "Solapur",
  "Bhiwadi",
  "Hanumangarh",
  "Kolkata",
  "Palampur",
  "Somnath",
  "Bhopal",
  "Hargeisa",
  "Kota",
  "Panipat",
  "Sonipat",
  "Bhubaneswar",
  "Haridwar",
  "Latur",
  "Pathankot",
  "Srinagar",
  "Bidar",
  "Hosur",
  "Lucknow",
  "Pilibhit",
  "Sriperumbudur",
  "Birgunj",
  "Hyderabad",
  "Ludhiana",
  "Pondicherry",
  "Thiruvananthapuram",
  "Bodhgaya",
  "Indore",
  "Lusaka (Zambia)",
  "Poovar Island - Kerala",
  "Tirupati",
  "Chandigarh",
  "Jaipur",
  "Mahabalipuram",
  "Raipur",
  "Udaipur",
  "Chennai",
  "Jaisalmer",
  "Manali",
];

const images = [
  "/assets/images/our-philosophy-img.jpg",
  "/assets/images/hotels-in-beaches.png",
  "/assets/images/hotels-in-pilgrimages.png",
  "/assets/images/leisure-hotels-card1.png",
  "/assets/images/about-banner-img.png",
  "/assets/images/media-download-center3.png",
  "/assets/images/media-download-center4.png",
  "/assets/images/media-download-center5.jpg",
  "/assets/images/weekend-getaway-hotels.png",
  "/assets/images/media-download-center1.jpg",
  "/assets/images/sarovar-premiere-rishikesh.png",
  "/assets/images/media-press-releases-img.jpg",
  "/assets/images/destinations-banner.png",
  "/assets/images/sarovar-hotels-banner.png",
  "/assets/images/leisure-hotels-card2.png",
  "/assets/images/conference-hotels.png",
];

const countByCity = {
  Agra: 4,
  Ahmedabad: 3,
  Amritsar: 2,
  "Bangalore (Bengaluru)": 3,
  Birgunj: 2,
  Chitwan: 3,
  Goa: 5,
  Hargeisa: 2,
  Jaipur: 7,
  Jalandhar: 4,
  "Mathura- Vrindavan": 5,
  Rajkot: 2,
  "Kampala (Uganda)": 3,
  "Kathmandu (Nepal)": 4,
  "Lusaka (Zambia)": 2,
  Mumbai: 4,
  "Nairobi (Kenya)": 3,
  "New Delhi": 8,
  Pune: 2,
  Raipur: 6,
  Udaipur: 2,
  Varanasi: 2,
};

const customHotels = {
  Jaipur: [
    {
      title: "Golden Tulip Jaipur, Kukas",
      address: "Plot No. 1, Kukas Industrial Area, NH-8, Jaipur, Rajasthan",
      description:
        "We are pleased to announce that our pool, gym, and spa are now fully operational and open for guests to enjoy in royal Jaipur.",
    },
    {
      title: "Sarovar Portico, Jaipur - A Premium Hotel in Jaipur",
      address: "Plot no. 90, Prince Road, Off Queens Road, Bhan Nagar, Jaipur, Rajasthan",
      description:
        "A leisure trip to royal Rajasthan can never be complete without Jaipur. The capital city offers signature Sarovar hospitality.",
    },
    {
      title: "Sarovar Premiere, Jaipur - A Premium Hotel in Lalkothi Jaipur",
      address: "Sahakar Marg, Tonk Rd, Lalkothi, Jaipur, Rajasthan",
      description:
        "Jaipur, the capital city and popularly called the Pink City, is known for breathtaking colors, palaces, and heritage luxury.",
    },
    {
      title: "Hometel Jaipur",
      address: "Near Railway Station, Gopalpura Bypass, Jaipur, Rajasthan",
      description:
        "Modern budget hotel providing comfortable rooms, high-speed Wi-Fi, all-day dining, and executive meeting facilities.",
    },
    {
      title: "Sarovar Grand Jaipur",
      address: "C-Scheme, Ashok Nagar, Jaipur, Rajasthan",
      description:
        "Luxury business and leisure hotel featuring spacious suites, rooftop swimming pool, fine dining restaurant, and banquets.",
    },
    {
      title: "Royal Tulip Jaipur",
      address: "Kukas Palace Road, Jaipur, Rajasthan",
      description:
        "Palatial resort offering lush green lawns, traditional Rajasthani architecture, luxury spa, and grand event venues.",
    },
    {
      title: "Tulip Inn Jaipur",
      address: "MI Road, City Centre, Jaipur, Rajasthan",
      description:
        "Conveniently located in the heart of Jaipur, close to Hawa Mahal and City Palace for leisure and business travelers.",
    },
  ],
  Agra: [
    {
      title: "Crystal Sarovar Premiere Agra",
      address: "Fatehabad Road, Tajganj, Agra, Uttar Pradesh",
      description:
        "Offering stunning views of the Taj Mahal, Crystal Sarovar Premiere Agra features luxury rooms, rooftop pool, and multi-cuisine dining.",
    },
    {
      title: "Sarovar Portico Agra",
      address: "Taj East Gate Road, Agra, Uttar Pradesh",
      description:
        "Located close to the world-famous Taj Mahal monument, providing premium accommodations and warm hospitality.",
    },
    {
      title: "The Grand Imperial Sarovar Agra",
      address: "MG Road, Agra, Uttar Pradesh",
      description:
        "Heritage luxury hotel offering royal ambiance, lush gardens, swimming pool, and fine dining culinary experiences.",
    },
    {
      title: "Hometel Suites Agra",
      address: "Sanjay Place, Agra, Uttar Pradesh",
      description:
        "Contemporary business hotel in Agra's commercial hub with modern guest amenities and versatile event spaces.",
    },
  ],
  Jalandhar: [
    {
      title: "Sarovar Portico Jalandhar",
      address: "GT Road, Jalandhar, Punjab",
      description:
        "Premier business hotel offering stylish rooms, multi-cuisine restaurant, bar, and corporate conference venues.",
    },
    {
      title: "Sarovar Premiere Jalandhar",
      address: "Model Town, Jalandhar, Punjab",
      description:
        "Upscale hotel featuring contemporary suites, health club, swimming pool, and grand wedding banquets.",
    },
    {
      title: "Hometel Jalandhar",
      address: "Civil Lines, Jalandhar, Punjab",
      description:
        "Smart budget accommodation with comfortable rooms and prompt service for business travellers.",
    },
    {
      title: "Golden Tulip Jalandhar",
      address: "Cantt Road, Jalandhar, Punjab",
      description:
        "Luxury hotel with elegant interiors, fine dining restaurant, and state-of-the-art meeting rooms.",
    },
  ],
  "Mathura- Vrindavan": [
    {
      title: "Sarovar Portico Vrindavan",
      address: "Chhatikara Road, Vrindavan, Uttar Pradesh",
      description:
        "Tranquil pilgrimage retreat close to Bankey Bihari Temple and ISKCON Vrindavan, offering pure vegetarian dining.",
    },
    {
      title: "Sarovar Premiere Mathura",
      address: "Delhi-Agra Highway, Mathura, Uttar Pradesh",
      description:
        "Spiritual and business hotel with spacious rooms, swimming pool, and easy access to Krishna Janmabhoomi.",
    },
    {
      title: "Hometel Mathura",
      address: "Dampier Nagar, Mathura, Uttar Pradesh",
      description:
        "Comfortable stay options for pilgrims and leisure travelers visiting sacred temples of Mathura.",
    },
    {
      title: "Golden Tulip Mathura",
      address: "Vrindavan Road, Mathura, Uttar Pradesh",
      description:
        "Modern luxury hotel offering serene ambience, multi-cuisine vegetarian restaurant, and banquet facilities.",
    },
    {
      title: "Sarovar Grand Vrindavan",
      address: "Raman Reti, Vrindavan, Uttar Pradesh",
      description:
        "Peaceful resort with lush lawns, meditation hall, vegetarian restaurant, and family suites.",
    },
  ],
  Rajkot: [
    {
      title: "Sarovar Portico Rajkot",
      address: "Kalawad Road, Rajkot, Gujarat",
      description:
        "Leading business hotel in Rajkot featuring modern guest rooms, all-day dining, and business center.",
    },
    {
      title: "Hometel Rajkot",
      address: "150 Feet Ring Road, Rajkot, Gujarat",
      description:
        "Smart, affordable hotel with comfortable rooms, Wi-Fi, and convenient location near commercial centers.",
    },
  ],
};

const cityStateGroups = {
  "Andhra Pradesh": ["Kakinada", "Tirupati"],
  Assam: ["Dibrugarh", "Siliguri"],
  Bihar: ["Bodhgaya"],
  Chandigarh: ["Chandigarh"],
  Chhattisgarh: ["Raipur"],
  Delhi: ["New Delhi"],
  Goa: ["Goa"],
  Gujarat: ["Ahmedabad", "Bhavnagar", "Gandhidham", "Junagadh", "Morbi", "Rajkot", "Sasan Gir", "Somnath"],
  Haryana: ["Bhiwadi", "Faridabad", "Gurgaon (Gurugram)", "Hanumangarh", "Panipat", "Sonipat"],
  "Himachal Pradesh": ["Baddi", "Dalhousie", "Manali", "Palampur", "Shimla - Mashobra"],
  "Jammu and Kashmir": ["Jammu", "Katra", "Pahalgam", "Pathankot", "Srinagar"],
  Jharkhand: ["Deoghar", "Ranchi"],
  Karnataka: ["Bangalore (Bengaluru)", "Bidar", "Hosur", "Mysore", "Sriperumbudur"],
  Kerala: ["Kochi", "Poovar Island - Kerala", "Thiruvananthapuram"],
  "Madhya Pradesh": ["Bhopal", "Indore"],
  Maharashtra: ["Latur", "Mumbai", "Navi Mumbai", "Pune", "Solapur"],
  Nepal: ["Birgunj", "Chitwan", "Kathmandu (Nepal)"],
  Odisha: ["Bhubaneswar"],
  "Puducherry": ["Pondicherry"],
  Punjab: ["Amritsar", "Jalandhar", "Ludhiana"],
  Rajasthan: ["Ajmer", "Alwar", "Jaipur", "Jaisalmer", "Jodhpur", "Kota", "Udaipur"],
  Somaliland: ["Hargeisa"],
  Telangana: ["Hyderabad", "Secunderabad"],
  Uganda: ["Kampala (Uganda)"],
  "Uttar Pradesh": ["Agra", "Ayodhya", "Ghaziabad- Vaishali", "Gorakhpur", "Jhansi", "Lucknow", "Mathura- Vrindavan", "Noida", "Orai", "Pilibhit", "Shravasti"],
  Uttarakhand: ["Badrinath", "Bhimtal", "Dehradun", "Haridwar", "Jim Corbett", "Mussoorie", "Roorkee"],
  "West Bengal": ["Kolkata"],
  Zambia: ["Lusaka (Zambia)"],
  Kenya: ["Nairobi (Kenya)"],
  "Tamil Nadu": ["Chennai", "Mahabalipuram"],
};

const stateByCity = Object.entries(cityStateGroups).reduce((acc, [state, cities]) => {
  cities.forEach((city) => {
    acc[city] = state;
  });
  return acc;
}, {});

export function slugifyCity(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const internationalCitySlugs = [
  "birgunj",
  "chitwan",
  "hargeisa",
  "kampala-uganda",
  "kathmandu-nepal",
  "lusaka-zambia",
  "nairobi-kenya",
];

function getHotelDetailsForCity(city, count, cityImage) {
  if (customHotels[city]) {
    return customHotels[city].map((h, idx) => ({
      slug: slugifyCity(typeof h === "string" ? h : h.title),
      title: typeof h === "string" ? h : h.title,
      image: images[idx % images.length] || cityImage,
      state: stateByCity[city] || "India",
      city: city,
      citySlug: slugifyCity(city),
      count: 1,
      type: idx % 2 === 0 ? "Hotel" : "Resort",
      address: typeof h === "string" ? `${city} City Centre, ${stateByCity[city] || "India"}` : h.address,
      description:
        typeof h === "string"
          ? `${h} offers comfortable rooms, warm Sarovar hospitality, convenient access and thoughtful services in ${city}.`
          : h.description,
      amenitiesList: ["Pool", "Wi-Fi", "Dining", "Fitness", "Banquet"],
    }));
  }

  const templates = [
    `Sarovar Portico ${city}`,
    `Sarovar Premiere ${city}`,
    `Hometel ${city}`,
    `Golden Tulip ${city}`,
    `Royal Tulip ${city}`,
    `Sarovar Grand ${city}`,
    `Tulip Inn ${city}`,
    `Sarovar Business Hotel ${city}`,
  ];

  return templates.slice(0, count).map((hotelName, index) => ({
    slug: slugifyCity(hotelName),
    title: hotelName,
    image: images[index % images.length] || cityImage,
    state: stateByCity[city] || "India",
    city: city,
    citySlug: slugifyCity(city),
    count: 1,
    type: index % 2 === 0 ? "Hotel" : "Resort",
    address: `${city} City Centre, ${stateByCity[city] || "India"}`,
    description: `${hotelName} offers comfortable rooms, warm Sarovar hospitality, convenient access and thoughtful services for business and leisure travellers in ${city}.`,
    amenitiesList: ["Pool", "Wi-Fi", "Dining", "Fitness", "Banquet"],
  }));
}

export const destinationCities = cityNames.map((name, index) => ({
  name,
  slug: slugifyCity(name),
  image: images[index % images.length],
  count: countByCity[name] || ((index % 4) + 2),
  state: stateByCity[name] || "India",
}));

export const exploreIndiaCities = destinationCities.filter(
  (city) => !internationalCitySlugs.includes(city.slug)
);

export const exploreInternationalCities = destinationCities.filter((city) =>
  internationalCitySlugs.includes(city.slug)
);

export const cityHotelDetails = destinationCities.flatMap((city) =>
  getHotelDetailsForCity(city.name, city.count, city.image)
);

export function getHotelsByCitySlug(citySlug) {
  if (!citySlug || typeof citySlug !== "string") return [];
  const matches = cityHotelDetails.filter((hotel) => hotel.citySlug === citySlug);
  if (matches.length > 0) return matches;

  const city = destinationCities.find(
    (c) => c.slug === citySlug || (typeof c.slug === "string" && (citySlug.includes(c.slug) || c.slug.includes(citySlug)))
  );

  if (city) {
    return cityHotelDetails.filter((hotel) => hotel.citySlug === city.slug);
  }

  return [];
}

export function getCityBySlug(citySlug) {
  if (!citySlug || typeof citySlug !== "string") return null;
  return destinationCities.find(
    (city) =>
      city.slug === citySlug ||
      (typeof city.slug === "string" && (citySlug.endsWith(city.slug) || city.slug.endsWith(citySlug)))
  );
}

export function getCityHotel(slug) {
  if (!slug || typeof slug !== "string") return null;
  return cityHotelDetails.find((hotel) => hotel.slug === slug);
}
