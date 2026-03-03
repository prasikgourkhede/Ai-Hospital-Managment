import React, { useEffect, useState } from 'react';
import './Home.css';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Card from './Card';

const Home = () => {
  const [location, setLocation] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => console.error(err),
      { enableHighAccuracy: true }
    );
  }, []);

  const handleStartSypmCheck = () => {
    navigate("/check");
  };

  const handleDectorDirectory = () => {
    navigate("/ai-image");
  };

  return (
    <div className="home-wrapper">
      <Navbar />

      <header className="home-header">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text-content">
              <span className="badge">AI-Powered Healthcare</span>

              <h1 className="hero-title">
                Welcome to Smarter Health
              </h1>

              <p className="hero-description">
                Experience a new era of personal health management.
                Our AI analyzes your symptoms in seconds.
              </p>

              <div className="cta-group">
                <div className='button-cta'>
                  <button
                    onClick={handleStartSypmCheck}
                    className="main-cta-btn"
                  >
                    🧠 Describe your symptoms naturally
                  </button>

                  <button
                    onClick={handleDectorDirectory}
                    className="main-cta-btn"
                  >
                    🔍 Get instant AI-driven analysis
                  </button>
                </div>

                <span className="confidential-text">
                  🔒 Confidential • Fast • Accurate
                </span>
              </div>
            </div>

            <div className="hero-visual-content">
              <div className="glass-card main-card">
                <div className="scan-line"></div>
                <img
                  src="https://png.pngtree.com/png-vector/20250124/ourmid/pngtree-innovative-medical-robot-ai-doctor-in-clinical-setting-image-png-image_15323571.png"
                  alt="Human Body AI"
                  className="body-visual"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Only Card logic changed — UI untouched */}
      <Card userLocation={location} />
      <Footer />
    </div>
  );
};

export default Home;