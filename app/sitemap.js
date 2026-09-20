import { hotelPreferenceDetails } from "@/data/hotelPreferenceData";
import { cityHotelDetails, destinationCities } from "@/data/cityHotelData";
import { blogs } from "@/data/blogData";
import { pressReleases } from "@/data/pressReleaseData";

export default function sitemap() {
  const baseUrl = "https://www.sarovarhotels.com";

  const staticRoutes = [
    "",
    "/about",
    "/blog",
    "/book-your-stay",
    "/business-travel",
    "/careers",
    "/contact-us",
    "/csr",
    "/destinations",
    "/destinations/india",
    "/destinations/international",
    "/dining",
    "/experiences",
    "/explore-hotels",
    "/explore-international",
    "/family-holidays",
    "/faq",
    "/from",
    "/hotel-directory",
    "/hotels",
    "/india",
    "/leisure-hotels",
    "/media",
    "/media-contacts",
    "/media-download-center",
    "/media-press-releases",
    "/meeting",
    "/new-upcoming-hotels",
    "/news-room",
    "/our-brands",
    "/our-offer",
    "/our-team",
    "/partner",
    "/privacy",
    "/rewards",
    "/sustainability",
    "/travel-tips",
    "/weddings",
    "/weekend-getaways",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const dynamicHotelsInCity = (destinationCities || []).map((city) => ({
    url: `${baseUrl}/hotels-in-${city.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const dynamicHotels = [...(hotelPreferenceDetails || []), ...(cityHotelDetails || [])].map(
    (hotel) => ({
      url: `${baseUrl}/hotels/${hotel.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  const dynamicExploreHotels = [...(hotelPreferenceDetails || []), ...(cityHotelDetails || [])].map(
    (hotel) => ({
      url: `${baseUrl}/explore-hotels/${hotel.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const dynamicBlogs = (blogs || []).map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const dynamicPressReleases = (pressReleases || []).map((pr) => ({
    url: `${baseUrl}/media-press-releases/${pr.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...dynamicHotelsInCity,
    ...dynamicHotels,
    ...dynamicExploreHotels,
    ...dynamicBlogs,
    ...dynamicPressReleases,
  ];
}
