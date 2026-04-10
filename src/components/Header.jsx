import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <Link to="/">
              <img 
                src="/assets/common/logo.svg" 
                alt="Fantatuscia Logo" 
                className="logo-img"
              />
            </Link>
          </div>

          {/* Navigation */}
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <ul className="nav-list">
              <li className="nav-item">
                <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/la-lega" className="nav-link" onClick={() => setIsMenuOpen(false)}>La Lega</Link>
              </li>
              <li className="nav-item">
                <Link to="/iscrizioni" className="nav-link" onClick={() => setIsMenuOpen(false)}>Iscrizioni</Link>
              </li>
              <li className="nav-item">
                <Link to="/contatti" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contatti</Link>
              </li>
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button 
            className="mobile-menu-btn"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${isMenuOpen ? 'hamburger-open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
