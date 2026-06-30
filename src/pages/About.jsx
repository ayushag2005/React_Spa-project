import React, { useEffect } from "react";
import {
  FaBullseye,
  FaEye,
  FaLaptopCode,
  FaUsers,
  FaRocket,
  FaCheckCircle,
} from "react-icons/fa";

function About() {
  useEffect(() => {
    document.title = "DevPage | About";
  }, []);
  return (
    <section className="about-page">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">About Us</span>

          <h2 className="section-title">Building Modern React Applications</h2>

          <p className="section-description">
            Our mission is to build responsive, scalable, and modern web
            applications using React and industry-standard technologies.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card-box">
            <FaRocket className="about-icon" />

            <h3>Our Mission</h3>

            <p>
              Deliver fast, beautiful and user-friendly web experiences using
              React and modern frontend technologies.
            </p>
          </div>

          <div className="about-card-box">
            <FaEye className="about-icon" />

            <h3>Our Vision</h3>

            <p>
              Become a leading team in developing modern, responsive and
              accessible web applications.
            </p>
          </div>

          <div className="about-card-box">
            <FaBullseye className="about-icon" />

            <h3>Our Goal</h3>

            <p>
              Create applications with excellent UI, smooth navigation and clean
              code structure.
            </p>
          </div>
        </div>

        <div className="about-content">
          <div className="about-left">
            <h2>Why Choose This Project?</h2>

            <p>
              This internship project demonstrates React fundamentals, component
              architecture, routing, state management, responsive design and
              reusable UI components.
            </p>

            <ul>
              <li>
                <FaCheckCircle />
                React Router Navigation
              </li>

              <li>
                <FaCheckCircle />
                Responsive Layout
              </li>

              <li>
                <FaCheckCircle />
                Context API
              </li>

              <li>
                <FaCheckCircle />
                Clean Folder Structure
              </li>
            </ul>
          </div>

          <div className="about-right">
            <div className="skill-card">
              <FaLaptopCode />

              <h3>Modern Development</h3>
            </div>

            <div className="skill-card">
              <FaUsers />

              <h3>Reusable Components</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
