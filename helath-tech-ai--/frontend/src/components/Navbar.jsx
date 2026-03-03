import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        {/* Logo Section */}
        <div className="navbar-logo">
          <Link to="/" className="logo-link">
            <HeartPulse className="icon-logo" />
            <span className="logo-text">Meditech <span className='logo-text-span'>AI</span></span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="nav-menu-desktop">
          <Link to="/login" className="login-btn">Login</Link>
        

        </div>
      </div>

      {/* Mobile Menu Links */}
      {isOpen && (
        <div className="nav-menu-mobile">
          <Link to="/check" onClick={() => setIsOpen(false)}>Symptom Checker</Link>
          <Link to="/reminders" onClick={() => setIsOpen(false)}>Reminders</Link>
          <Link to="/profile" onClick={() => setIsOpen(false)}>My Health</Link>
          <Link to="/login" className="mobile-login-btn" onClick={() => setIsOpen(false)}>Login</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;