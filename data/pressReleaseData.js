export const pressReleases = [
  {
    slug: "sarovar-premiere-opens-in-rishikesh",
    category: "HOTEL OPENINGS",
    title: "Sarovar Premiere Opens in Rishikesh",
    location: "Rishikesh, Uttarakhand",
    date: "30 JUL 2026",
    readTime: "5 Min Read",
    image: "/assets/images/media-press-releases1.png",
    introTitle: "Sarovar Hotels Expands Its Presence with the Opening of Sarovar Premiere Rishikesh",
    introBody:
      "Sarovar Hotels is delighted to announce the opening of Sarovar Premiere Rishikesh, a premium hospitality destination that brings together modern luxury, warm Indian hospitality, and the spiritual charm of one of India's most iconic destinations. Located in the heart of Rishikesh, the new hotel offers thoughtfully designed accommodations, exceptional dining experiences, contemporary event spaces, and world-class amenities.",
    sections: [
      {
        heading: "A New Destination for Memorable Stays",
        body:
          "Surrounded by the breathtaking beauty of the Himalayas and the sacred River Ganges, Sarovar Premiere Rishikesh offers guests an opportunity to experience serenity without compromising on comfort. Whether exploring the city's renowned temples, attending the Ganga Aarti, enjoying adventure activities, or simply unwinding amidst nature, guests can enjoy a stay that combines convenience, elegance, and personalized service.",
      },
      {
        heading: "Contemporary Comfort Meets Timeless Hospitality",
        body:
          "The hotel features elegantly designed guest rooms and suites equipped with modern amenities to provide a comfortable and relaxing stay.",
        amenitiesList: [
          "Spacious Rooms & Suites",
          "Swimming Pool",
          "All-Day Dining Restaurant",
          "Banquet & Meeting Spaces",
          "Rooftop Dining Experience",
          "Complimentary High-Speed Wi-Fi",
          "Wellness & Fitness Centre",
          "Concierge & Travel Assistance",
        ],
      },
      {
        heading: "Discover the Spirit of Rishikesh",
        body:
          "Known as the Yoga Capital of the World, Rishikesh attracts visitors from across the globe for its spiritual heritage, adventure sports, and scenic beauty. Guests staying at Sarovar Premiere Rishikesh can conveniently explore nearby attractions, including:",
        attractions: [
          { name: "Triveni Ghat", image: "/assets/images/hotels-in-beaches.png" },
          { name: "Ram Jhula", image: "/assets/images/hotels-in-hills.png" },
          { name: "Beatles Ashram", image: "/assets/images/hotels-in-pilgrimages.png" },
          { name: "Laxman Jhula", image: "/assets/images/weekend-getaway-hotels.png" },
          { name: "Rajaji National Park", image: "/assets/images/wedding-hotels.png" },
          { name: "River Rafting on the Ganges", image: "/assets/images/wonder-banner-img.jpg" },
        ],
      },
    ],
  },
  {
    slug: "celebrating-25-years-of-hospitality-excellence",
    category: "BRAND ANNOUNCEMENT",
    title: "Celebrating 25 Years of Hospitality Excellence",
    location: "New Delhi, India",
    date: "30 JUL 2026",
    readTime: "4 Min Read",
    image: "/assets/images/media-press-releases2.png",
    introTitle: "Sarovar Hotels Marks Quarter Century of Warm Indian Hospitality",
    introBody:
      "Sarovar Hotels proudly celebrates 25 years of delivering warm, authentic hospitality across India and international destinations. From modest beginnings to a leading hotel chain with over 140 properties, Sarovar has consistently redefined comfortable stays and trusted guest service.",
    sections: [
      {
        heading: "A Legacy of Trust and Growth",
        body:
          "Over the past 25 years, Sarovar Hotels has expanded across metro hubs, business districts, leisure destinations, and spiritual retreats. Our commitment to value-driven hospitality has established Sarovar as a household brand trusted by millions of domestic and international travelers.",
      },
    ],
  },
  {
    slug: "honoured-for-excellence-in-guest-experience",
    category: "AWARDS & RECOGNITION",
    title: "Honoured for Excellence in Guest Experience",
    location: "Mumbai, India",
    date: "30 JUL 2026",
    readTime: "3 Min Read",
    image: "/assets/images/media-press-releases3.png",
    introTitle: "Sarovar Hotels Awarded Best Mid-Market Hotel Chain",
    introBody:
      "Sarovar Hotels has been recognized at the annual National Hospitality Awards for outstanding performance, guest satisfaction, and operational excellence across its nationwide portfolio.",
    sections: [
      {
        heading: "Excellence Driven by Dedicated Service",
        body:
          "The award highlights the dedication of Sarovar's team members who ensure every guest enjoys seamless comfort, hygienic accommodations, and personalized care during their stays.",
      },
    ],
  },
  {
    slug: "new-sustainability-initiative-across-hotels",
    category: "ESG IMPACT",
    title: "New Sustainability Initiative Across Hotels",
    location: "Bengaluru, India",
    date: "30 JUL 2026",
    readTime: "4 Min Read",
    image: "/assets/images/media-press-releases4.png",
    introTitle: "Driving Green Hospitality with Renewable Energy and Plastic Reduction",
    introBody:
      "Sarovar Hotels announces a comprehensive environmental sustainability roadmap aiming to eliminate single-use plastics and increase solar energy adoption across all hotel properties.",
    sections: [
      {
        heading: "Responsible Hospitality for a Sustainable Future",
        body:
          "Key measures include rainwater harvesting, in-house water bottling plants, energy-efficient HVAC technology, and organic waste composting at all major hotels.",
      },
    ],
  },
  {
    slug: "strategic-partnership-with-tourism-board",
    category: "PARTNERSHIP",
    title: "Strategic Partnership With Tourism Board",
    location: "Jaipur, Rajasthan",
    date: "30 JUL 2026",
    readTime: "3 Min Read",
    image: "/assets/images/media-press-releases5.png",
    introTitle: "Promoting Heritage Destinations and Regional Tourism Growth",
    introBody:
      "Sarovar Hotels partners with regional tourism authorities to boost heritage travel, local employment, and authentic cultural experiences across tier-2 and tier-3 cities.",
    sections: [
      {
        heading: "Unlocking Emerging Travel Hubs",
        body:
          "Through joint promotional campaigns and infrastructure development, Sarovar continues to unlock hidden gems and historic destinations for global travelers.",
      },
    ],
  },
  {
    slug: "new-executive-leadership-appointment",
    category: "EXECUTIVE TEAM",
    title: "New Executive Leadership Appointment",
    location: "New Delhi, India",
    date: "30 JUL 2026",
    readTime: "4 Min Read",
    image: "/assets/images/media-press-releases6.png",
    introTitle: "Sarovar Hotels Strengthens Executive Leadership Team",
    introBody:
      "Sarovar Hotels is pleased to announce key additions to its executive team to accelerate digital transformation, brand expansion, and elevated guest experiences.",
    sections: [
      {
        heading: "Driving Next Generation Growth",
        body:
          "The new leadership team brings decades of global luxury hospitality experience, focusing on tech-enabled guest journeys and sustainable hotel operations.",
      },
    ],
  },
];

export function getPressReleaseBySlug(slug) {
  return pressReleases.find((pr) => pr.slug === slug);
}
