export default function HotelDetailsContent({ hotel }) {
  return (
    <section className="hotel-detail-content-section">
      <div className="srcn-container hotel-detail-content">
        <div>
          <span className="destinations-kicker">Hotel Category</span>
          <h2 className="destinations-title">About {hotel.title}</h2>
          <p className="stay-content-tilte">{hotel.description}</p>
          <div className="hotel-detail-actions">
            <a href="/hotels" className="common-btn-area">
              Back to Hotels
            </a>
            <a href="/contact-us" className="common-btn-area">
              Contact Us
            </a>
          </div>
        </div>

        <div className="hotel-detail-facts">
          {hotel.price ? (
            <div>
              <span>Starting Price</span>
              <strong>Rs. {hotel.price.toLocaleString("en-IN")}</strong>
            </div>
          ) : null}
          <div>
            <span>State</span>
            <strong>{hotel.state}</strong>
          </div>
          <div>
            <span>City</span>
            <strong>{hotel.city}</strong>
          </div>
          <div>
            <span>Available Hotels</span>
            <strong>{hotel.count}</strong>
          </div>
          <div>
            <span>Amenities</span>
            <strong>{hotel.amenities}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
