import React, { useState } from "react";
import "../CSS/Navbar.css";
import logo from "../assets/logo.avif";
import { FaArrowRightLong, FaEnvelope, FaClock, FaBellConcierge, FaPhone, FaLocationDot, FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";


function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="nav-container">
      <section className="nav-top">
        <div className="nav-top-left">
          <p>
            <FaLocationDot className="icon" />
            <span>2 Bury Old Road, Manchester, M8 9JN</span>
          </p>
          <p>
            <FaClock className="icon" />
            <span>Mon–Sat 11am–11:30pm, Sun 12pm–11pm</span>
          </p>
        </div>
        <div className="nav-top-right">
          <p>
            <FaPhone className="icon" />
            <span>1234567899</span>
          </p>
          <p>
            <FaEnvelope className="icon" />
            <span>reservations@cafeitaliamanchester.co.uk</span>
          </p>
        </div>
      </section>

      <div className="nav-bg">
        <div className="nav-overlay">
          <div className="nav-main">
            {/* Hamburger Menu Button */}
            <div className="hamburger-menu" onClick={toggleMenu}>
              {isMenuOpen ? <FaTimes className="icon" /> : <FaBars className="icon" />}
            </div>

            <nav className={`nav-links ${isMenuOpen ? "nav-links-active" : ""}`}>
              <ul>
                <li><a href="#" onClick={closeMenu}>HOME</a></li>
                <li><a href="#" onClick={closeMenu}>MENU</a></li>
                <li><a href="#" onClick={closeMenu}>ABOUT</a></li>
                <li><a href="#" onClick={closeMenu}>CONTACT</a></li>
              </ul>
            </nav>

            <div className="nav-logo">
              <img src={logo} alt="Cafe Italia Logo" />
            </div>

            <div className="nav-button">
              <button>
                <span>BOOK TABLE</span>
                <FaArrowRightLong className="icon" />
              </button>
            </div>
          </div>

          <div className="view">
            <p>
              <FaBellConcierge className="icon" />
              <span>VIEW MENU</span>
            </p>
          </div>

          <div className="hero-heading">
            <div className="hero-box">
              <h1 className="head">
                Welcome To <br /> <span>Cafe Italia</span>
              </h1>
              <button className="menu-btn">
                <span>VIEW MENU &#8594;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;