import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinationCities, getCityBySlug, getHotelsByCitySlug } from "@/data/cityHotelData";

export function generateStaticParams() {
  return destinationCities.map((city) => ({
    slug: city.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = (await params) || {};
  const slug = resolvedParams.slug || "";
  const city = getCityBySlug(slug);
  const cityName = city
    ? city.name
    : slug
    ? slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
    : "Destination";

  return {
    title: `Hotels in ${cityName} | Sarovar Hotels & Resorts`,
    description: `Book best hotels in ${cityName}. Explore luxury resorts, business hotels, amenities and exclusive offers at Sarovar Hotels in ${cityName}.`,
  };
}

export default async function HotelsInCityPage({ params }) {
  const resolvedParams = (await params) || {};
  const slug = resolvedParams.slug || "";
  const city = getCityBySlug(slug);
  const hotels = getHotelsByCitySlug(slug);

  const cityName = city
    ? city.name
    : slug
    ? slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
    : "Destination";

  if (!slug || (!city && hotels.length === 0)) {
    notFound();
  }

  return (
    <main className="hotels-in-city-page">
      {/* Hero Banner */}
      <section className="destination-hero-section">
        <div className="destination-hero-banner">
          <div className="destination-hero-overlay"></div>
          <div className="srcn-container">
            <div className="destination-hero-content">
              <span className="destination-kicker">EXPLORE DESTINATION</span>
              <h1 className="destination-hero-title">Hotels in {cityName}</h1>
              <p className="destination-hero-desc">
                Experience world-class Sarovar hospitality, luxurious stay options, fine dining, and modern amenities in {cityName}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Cards Grid Section */}
      <section className="hotels-listing-section discover-friendly-sec">
        <div className="srcn-container">
          <div className="hotels-listing-header">
            <h2 className="hotels-count-title">
              Showing {hotels.length} hotels in {cityName}
            </h2>
          </div>

          <div className="hotels-listing-grid">
            {hotels.map((hotel, index) => (
              <article key={hotel.slug || index} className="hotel-item-card">
                {/* Hotel Image */}
                <div className="hotel-card-image-wrap">
                  <Image
                    src={hotel.image}
                    alt={hotel.title}
                    width={600}
                    height={380}
                    className="hotel-card-img"
                  />
                </div>

                {/* Hotel Content Body */}
                <div className="hotel-card-info-body">
                  <h3 className="hotel-card-title">{hotel.title}</h3>

                  {/* Location Address with Pin Icon */}
                  <div className="hotel-card-location">
                    <i className="fa fa-map-marker location-icon" aria-hidden="true"></i>
                    <span>{hotel.address}</span>
                  </div>

                  {/* Description */}
                  <p className="hotel-card-description">{hotel.description}</p>

                  {/* Amenities Row */}
                  <div className="hotel-card-amenities-section">
                    <span className="amenities-label">Amenities</span>
                    <div className="amenities-icons-row">
                      <div className="amenity-badge" title="Swimming Pool">
                        <i className="fa fa-cutlery"></i>
                      </div>
                      <div className="amenity-badge" title="Free High-Speed Wi-Fi">
                        <i className="fa fa-wifi"></i>
                      </div>
                      <div className="amenity-badge" title="Fine Dining Restaurant">
                        <i className="fa fa-coffee"></i>
                      </div>
                      <div className="amenity-badge" title="Banquet & Event Hall">
                        <i className="fa fa-building"></i>
                      </div>
                      <div className="amenity-badge" title="Parking & Valet">
                        <i className="fa fa-car"></i>
                      </div>
                      <span className="more-amenities-text">+{14 + (index % 3)} More</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="hotel-card-action-bar">
                    <Link
                      href={`/hotels/${hotel.slug}`}
                      className="sarovar-hotels-btn common-btn-area view-hotel-btn"
                    >
                      View hotel
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {hotels.length === 0 && (
            <div className="no-hotels-found">
              <p>No hotels currently listed in {cityName}. Explore our other incredible destinations across India.</p>
              <Link href="/destinations" className="sarovar-hotels-btn common-btn-area">
                Explore Destinations
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
