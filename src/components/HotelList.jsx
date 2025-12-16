import HotelCard from "./HotelCard";
import "./HotelList.css";

function HotelList({
  hotels,
  favorites,
  onFavoriteToggle,
  onHotelClick,
  loading,
}) {
  if (loading) {
    return (
      <div className="hotel-list-loading">
        <p>Loading hotels...</p>
      </div>
    );
  }

  if (hotels.length === 0) {
    return (
      <div className="hotel-list-empty">
        <p>No hotels found</p>
      </div>
    );
  }

  return (
    <div className="hotel-list">
      {hotels.map((hotel) => (
        <HotelCard
          key={hotel.id}
          hotel={hotel}
          isFavorite={favorites.includes(hotel.id)}
          onFavoriteToggle={onFavoriteToggle}
          onClick={onHotelClick}
        />
      ))}
    </div>
  );
}

export default HotelList;
