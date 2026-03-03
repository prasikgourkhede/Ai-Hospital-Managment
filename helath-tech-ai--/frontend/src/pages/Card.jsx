import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Card.css";

const Card = ({ userLocation }) => {
  
  const navigate = useNavigate();

  // 🔥 Fixed Ordered Images (NOT random)
  const hospitalImage = [
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce3",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118",
    "https://images.unsplash.com/photo-1538108149393-fbbd81895907",
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d",
    "https://plus.unsplash.com/premium_photo-1681843126728-04eab730febe?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1551190822-a9333d879b1f",
    "https://images.unsplash.com/photo-1587351021759-3e566b3db4f1",
    "https://images.unsplash.com/photo-1600959907703-125ba1374a12",
    "https://images.unsplash.com/photo-1584515933487-779824d29309",
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
    "https://images.unsplash.com/photo-1563213126-a4273aed2016",
    "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b",
    "https://images.unsplash.com/photo-1576765607924-b7b8b4e1a6c3",
    "https://images.unsplash.com/photo-1587502536263-3a2d0f5c6e68",
    "https://images.unsplash.com/photo-1588776814546-b7f8a5c09c5b",
  ];

  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userLocation?.lat || !userLocation?.lng) return;

    const fetchHospitals = async () => {
      try {
        const response = await axios.post(
          "http://localhost:3000/hospital/location",
          {
            latitude: userLocation.lat,
            longitude: userLocation.lng,
          },
          { withCredentials: true }
        );

        // Log the response to see the data structure
        console.log("API Response:", response.data);
        
        setHospitals(response.data.locations || []);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch hospitals.");
      } finally {
        setLoading(false);
      }
    };

    fetchHospitals();
  }, [userLocation]);

    
    // Ensure we're passing all coordinates with proper field names
    const handleCardClick = (hospital, imageUrl) => {
      console.log("Clicked hospital:", hospital.name, "ID:", hospital._id || hospital.id);
      navigate("/hospitalLocation", {
        state: {
          hospital: {
            ...hospital,
            selectedImage: imageUrl, // ✅ PASS IMAGE HERE
          },
          userLocation: {
            lat: userLocation?.lat,
            lng: userLocation?.lng,
            latitude: userLocation?.lat,
            longitude: userLocation?.lng,
          },
        },
      });
    };

  return (
    <div className="home-container">
      <div className="listings-header">
        <h1 className="card-heading">Hospitals Near You</h1>
        <p>Find the best healthcare facilities in your area</p>
      </div>

      {loading && (
        <div className="loading">
          🏥 Finding hospitals near your location...
        </div>
      )}

      {!loading && error && <div className="error">{error}</div>}

      {!loading && !error && (
        <div className="hospital-grid">
          {hospitals.length > 0 ? (
            hospitals.map((hospital, index) => {
              // Create a truly unique key using multiple identifiers
              const uniqueKey = hospital._id || hospital.id || `hospital-${index}-${hospital.name?.replace(/\s+/g, '-')}`;

              // ✅ Assign image by index (NOT random)
              const fallbackImage =
                hospitalImage[index % hospitalImage.length];

                const imageUrl =
                hospital.image ||
                hospital.picture ||
                fallbackImage;

              return (
                <div
                  key={uniqueKey}
                  className="hospital-card"
                  onClick={() => handleCardClick(hospital, imageUrl)}
                >
                  <div
                    className="hospital-image"
                    style={{
                      backgroundImage: `url(${imageUrl}?auto=format&fit=crop&w=800&q=80)`,
                    }}
                  ></div>

                  <div className="hospital-content">
                    <h3 className="hospital-name">{hospital.name}</h3>
                    <p className="hospital-address">{hospital.address}</p>
                    <p className="hospital-distance">
                      Distance : {hospital.distance || "Distance unavailable"} km
                    </p>
                    {hospital.phone && (
                      <p className="hospital-phone">📞 {hospital.phone}</p>
                    )}
                    {hospital.rating && (
                      <p className="hospital-rating">
                        ⭐ {hospital.rating} / 5
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="no-hospitals">
              No hospitals found near your location.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Card;