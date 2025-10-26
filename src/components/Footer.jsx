import React from "react";
import "../CSS/Footer.css";
import logo from "../assets/logo.avif";
import { FaFacebook,FaGoogle,FaSquareXTwitter,FaSquareWhatsapp } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">
          <img src={logo} alt="logo" />
        </div>

        <ul className="footer-links">
          <li>HOME</li>
          <li>MENU</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
        </ul>

        <ul className="footer-social">
          <li><FaFacebook /></li>
          <li><FaGoogle /></li>
          <li><FaSquareXTwitter /></li>
          <li><FaSquareWhatsapp /></li>
        </ul>
      </div>

      <hr className="footer-line" />

      <p className="footer-bottom">
        © 2025 Indian Restaurant. All rights reserved |<span> Powered By Foodo</span>
      </p>
    </footer>
  );
}

export default Footer;
