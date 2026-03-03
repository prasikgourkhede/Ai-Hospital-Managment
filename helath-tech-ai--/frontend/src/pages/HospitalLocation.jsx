// HospitalLocation.js
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./HospitalLocation.css";

const HospitalLocation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { hospital, userLocation } = location.state || {};

  // ✅ SAFE REDIRECT (FIXED)
  useEffect(() => {
    if (!hospital) {
      navigate("/");
    }
  }, [hospital, navigate]);

  // Prevent render crash
  if (!hospital) return null;

  // Debug logs
  console.log("Hospital data:", hospital);
  console.log("User location:", userLocation);

  const handleBack = () => {
    navigate(-1);
  };

  const handleGetDirections = () => {
    const hospitalLat = hospital.latitude || hospital.lat;
    const hospitalLng = hospital.longitude || hospital.lng;

    const userLat = userLocation?.lat || userLocation?.latitude;
    const userLng = userLocation?.lng || userLocation?.longitude;

    console.log("Using user location:", { userLat, userLng });
    console.log("Using hospital location:", { hospitalLat, hospitalLng });

    if (hospitalLat && hospitalLng) {
      if (userLat && userLng) {
        const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${hospitalLat},${hospitalLng}&travelmode=driving&dir_action=navigate`;
        window.open(mapsUrl, "_blank");
      } else {
        window.open(
          `https://www.google.com/maps/search/?api=1&query=${hospitalLat},${hospitalLng}`,
          "_blank"
        );
      }
      return;
    }

    if (hospital.address) {
      const encodedAddress = encodeURIComponent(hospital.address);

      if (userLat && userLng) {
        const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${encodedAddress}&travelmode=driving&dir_action=navigate`;
        window.open(mapsUrl, "_blank");
      } else {
        window.open(
          `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`,
          "_blank"
        );
      }
      return;
    }

    if (hospital.name) {
      const encodedName = encodeURIComponent(hospital.name + " hospital");
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${encodedName}`,
        "_blank"
      );
    } else {
      alert("No location information available for this hospital.");
    }
  };

  const handleCallHospital = () => {
    if (hospital.phone) {
      window.location.href = `tel:${hospital.phone}`;
    } else {
      alert("Phone number not available");
    }
  };

  const handleWebsite = () => {
    if (hospital.website) {
      window.open(hospital.website, "_blank");
    } else {
      alert("Website not available");
    }
  };

  const distance =
    hospital.distance
      ? typeof hospital.distance === "number"
        ? hospital.distance.toFixed(2)
        : hospital.distance
      : null;

  return (
    <div className="newcard-container">
      <button className="back-button" onClick={handleBack}>
        ← Back to Hospitals
      </button>

      <div className="newcard-content">
        <div className="newcard-image-section">
          <div
            className="newcard-main-image"
            style={{
              backgroundImage: `url(${
                hospital.selectedImage ||
                hospital.image ||
                hospital.picture ||
                "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80"
              })`,
            }}
          >
            <div className="image-overlay">
              <h1 className="newcard-title">{hospital.name}</h1>
            </div>
          </div>
        </div>

        <div className="newcard-details-section">
          <div className="details-header">
            <h2>Hospital Information</h2>
          </div>

          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-icon">📍</span>
              <div className="detail-content">
                <h4>Address</h4>
                <p>{hospital.address || "Address not available"}</p>
              </div>
            </div>

            {hospital.phone && (
              <div className="detail-item">
                <span className="detail-icon">📞</span>
                <div className="detail-content">
                  <h4>Phone Number</h4>
                  <p className="clickable" onClick={handleCallHospital}>
                    {hospital.phone}
                  </p>
                </div>
              </div>
            )}

            {distance && (
              <div className="detail-item">
                <span className="detail-icon">🚗</span>
                <div className="detail-content">
                  <h4>Distance</h4>
                  <p>{distance} km from your location</p>
                </div>
              </div>
            )}

            {hospital.rating && (
              <div className="detail-item">
                <span className="detail-icon">⭐</span>
                <div className="detail-content">
                  <h4>Rating</h4>
                  <p>{hospital.rating} / 5</p>
                </div>
              </div>
            )}

            {hospital.openingHours && (
              <div className="detail-item">
                <span className="detail-icon">🕒</span>
                <div className="detail-content">
                  <h4>Opening Hours</h4>
                  <p>{hospital.openingHours}</p>
                </div>
              </div>
            )}

            {hospital.email && (
              <div className="detail-item">
                <span className="detail-icon">📧</span>
                <div className="detail-content">
                  <h4>Email</h4>
                  <p>{hospital.email}</p>
                </div>
              </div>
            )}

            {hospital.emergency && (
              <div className="detail-item">
                <span className="detail-icon">🚨</span>
                <div className="detail-content">
                  <h4>Emergency Services</h4>
                  <p className="emergency-badge">24/7 Available</p>
                </div>
              </div>
            )}
          </div>

          {hospital.description && (
            <div className="additional-info">
              <h3>About {hospital.name}</h3>
              <p>{hospital.description}</p>
            </div>
          )}

          {hospital.specialties?.length > 0 && (
            <div className="specialties-section">
              <h3>Medical Specialties</h3>
              <div className="specialties-list">
                {hospital.specialties.map((specialty, index) => (
                  <span key={index} className="specialty-tag">
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          )}

          {hospital.facilities?.length > 0 && (
            <div className="facilities-section">
              <h3>Facilities</h3>
              <div className="facilities-list">
                {hospital.facilities.map((facility, index) => (
                  <span key={index} className="facility-tag">
                    ✓ {facility}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="action-buttons">
            <button className="direction-btn" onClick={handleGetDirections}>
              🗺️ Get Directions
            </button>

            {hospital.phone && (
              <button className="call-btn" onClick={handleCallHospital}>
                📞 Call Hospital
              </button>
            )}

            {hospital.website && (
              <button className="website-btn" onClick={handleWebsite}>
                🌐 Visit Website
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalLocation;