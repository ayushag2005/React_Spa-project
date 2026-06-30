import React from "react";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company */}

        <div className="footer-column">
          <h2 className="footer-logo">DevPage</h2>

          <p>
            A modern React Single Page Application built using React Router,
            Context API and reusable components.
          </p>

          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

            <a href="#">
              <FaGithub />
            </a>
          </div>
        </div>

        {/* Quick Links */}

        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/about">About</Link>

          <Link to="/contact">Contact</Link>

          <Link to="/services">Services</Link>

          <Link to="/projects">Projects</Link>
        </div>

        {/* Services */}

        <div className="footer-column">
          <h3>Services</h3>

          <a href="#">Web Development</a>

          <a href="#">React Development</a>

          <a href="#">Responsive Design</a>

          <a href="#">UI / UX Design</a>

          <a href="#">Consultancy</a>
        </div>

        {/* Contact */}

        <div className="footer-column">
          <h3>Contact</h3>

          <p>📍 Ghaziabad, Uttar Pradesh</p>

          <p>📧 contact@devpage.com</p>

          <p>📞 +91 9876543210</p>

          <button className="top-btn" onClick={scrollTop}>
            <FaArrowUp />
            Back to Top
          </button>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <p>© 2026 DevPage. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
