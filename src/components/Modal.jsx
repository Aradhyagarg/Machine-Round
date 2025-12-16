import { useEffect } from "react";
import "./Modal.css";

function Modal({ hotel, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button
          className="modal-close"
          onClick={handleClose}
          aria-label="Close modal"
        >
          ×
        </button>

        <div className="modal-body">
          <h2 className="modal-title">{hotel.name}</h2>

          {hotel.location && <p className="modal-location">{hotel.location}</p>}

          {hotel.rating && (
            <div className="modal-rating">
              <span className="rating-value">⭐ {hotel.rating}</span>
            </div>
          )}

          <div className="modal-price">
            <span className="price-value">
              ₹{hotel.price.toLocaleString("en-IN")}
            </span>
            <span className="price-nights">/nights</span>
          </div>

          {hotel.inclusions && hotel.inclusions.length > 0 && (
            <div className="modal-inclusions">
              <h3 className="modal-section-title">Inclusions</h3>
              <ul className="inclusions-list">
                {hotel.inclusions.map((inclusion, index) => (
                  <li key={index} className="inclusion-item">
                    {inclusion}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hotel.description && (
            <div className="modal-description">
              <h3 className="modal-section-title">Description</h3>
              <div className="description-text">
                {hotel.description
                  .split(
                    /(?:Location:|Rooms:|Attractions:|Amenities:|Business Amenities:|Dining:)/
                  )
                  .map((section, index) => {
                    if (section.trim()) {
                      return <p key={index}>{section.trim()}</p>;
                    }
                    return null;
                  })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Modal;
