import React from "react";
import "../CSS/Navbar.css";
import logo from "../assets/logo.avif";
import { FaArrowRightLong, FaEnvelope, FaClock, FaBellConcierge, FaPhone, FaLocationDot } from "react-icons/fa6";

function Navbar() {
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
            <nav className="nav-links">
              <ul>
                <li><a href="#">HOME</a></li>
                <li><a href="#">MENU</a></li>
                <li><a href="#">ABOUT</a></li>
                <li><a href="#">CONTACT</a></li>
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