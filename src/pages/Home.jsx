import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCode,
  FaRocket,
  FaMobileAlt,
  FaShieldAlt,
  FaUsers,
  FaStar,
  FaCheckCircle,
  FaReact,
  FaLayerGroup,
} from "react-icons/fa";

function Home() {
  useEffect(() => {
    document.title = "DevPage | Home";
  }, []);
  return (
    <>
      {/* ================= HERO SECTION ================= */}

      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-badge">🚀 React Single Page Application</span>

            <h1>
              Build Modern
              <span> Web Experiences</span>
            </h1>

            <p>
              A professional Single Page Application built using React, React
              Router, Context API, reusable components, responsive design, and
              smooth user interaction.
            </p>

            <div className="hero-buttons">
              <Link to="/contact">
                <button className="primary-btn">Get Started</button>
              </Link>
              <button className="secondary-btn">View Features</button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="dashboard-card">
              <div className="dashboard-top">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="dashboard-body">
                <div className="analytics-card large-card">
                  <h4>SPA Performance</h4>
                  <div className="progress-line"></div>
                  <div className="progress-line short"></div>
                </div>

                <div className="analytics-grid">
                  <div className="small-analytics">
                    <FaReact />
                    <p>React</p>
                  </div>

                  <div className="small-analytics">
                    <FaLayerGroup />
                    <p>Router</p>
                  </div>
                </div>

                <div className="chart-area">
                  <div className="bar bar-one"></div>
                  <div className="bar bar-two"></div>
                  <div className="bar bar-three"></div>
                  <div className="bar bar-four"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ================= FEATURES SECTION ================= */}

      <section className="features-section">
        <div className="section-header">
          <span className="section-tag">Our Features</span>

          <h2>Why Choose Our React SPA?</h2>

          <p>
            Designed with modern UI principles, responsive layouts, reusable
            components, and smooth navigation to deliver the best user
            experience.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <FaRocket />
            </div>

            <h3>Lightning Fast</h3>

            <p>
              Optimized React architecture delivers fast loading, smooth page
              transitions, and excellent performance.
            </p>

            <a href="#">Learn More →</a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FaCode />
            </div>

            <h3>Reusable Components</h3>

            <p>
              Components are modular and reusable, making development faster and
              easier to maintain.
            </p>

            <a href="#">Learn More →</a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FaMobileAlt />
            </div>

            <h3>Responsive Design</h3>

            <p>
              Looks beautiful on desktops, tablets, and smartphones with a fully
              responsive layout.
            </p>

            <a href="#">Learn More →</a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FaShieldAlt />
            </div>

            <h3>Secure Structure</h3>

            <p>
              Built using React best practices with clean file organization and
              scalable code.
            </p>

            <a href="#">Learn More →</a>
          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section className="about-section">
        <div className="about-image">
          <div className="about-card">
            <div className="about-circle"></div>

            <div className="about-content">
              <h3>Modern React Development</h3>

              <p>
                This project demonstrates a professional Single Page Application
                using React Router, Context API, reusable components, responsive
                design, and modern UI practices.
              </p>

              <ul>
                <li>
                  <FaCheckCircle />
                  React Router Navigation
                </li>

                <li>
                  <FaCheckCircle />
                  Context API State Management
                </li>

                <li>
                  <FaCheckCircle />
                  Responsive Design
                </li>

                <li>
                  <FaCheckCircle />
                  Clean Folder Structure
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="about-text">
          <span className="section-tag">About Project</span>

          <h2>Professional Internship Project</h2>

          <p>
            This application follows industry standards and demonstrates
            practical knowledge of modern frontend development.
          </p>

          <div className="about-points">
            <div className="point">
              <FaReact />

              <div>
                <h4>React Framework</h4>

                <p>Component-based architecture for faster development.</p>
              </div>
            </div>

            <div className="point">
              <FaLayerGroup />

              <div>
                <h4>Scalable Code</h4>

                <p>Easy to expand with additional pages and functionalities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ================= STATS SECTION ================= */}

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-box">
            <h3>3+</h3>
            <p>Pages</p>
          </div>

          <div className="stat-box">
            <h3>10+</h3>
            <p>Components</p>
          </div>

          <div className="stat-box">
            <h3>100%</h3>
            <p>Responsive</p>
          </div>

          <div className="stat-box">
            <h3>SPA</h3>
            <p>Architecture</p>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}

      <section className="services-section">
        <div className="section-header">
          <span className="section-tag">Project Highlights</span>

          <h2>Built for Real Internship Evaluation</h2>

          <p>
            This project includes the required SPA concepts with a clean,
            attractive, and professional user interface.
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <FaUsers />

            <h3>User-Friendly Interface</h3>

            <p>
              Simple navigation, readable sections, and smooth layout improve
              the overall user experience.
            </p>
          </div>

          <div className="service-card active-service">
            <FaStar />

            <h3>Professional UI Design</h3>

            <p>
              Gradient backgrounds, modern cards, shadows, hover effects, and
              spacing make the project visually strong.
            </p>
          </div>

          <div className="service-card">
            <FaRocket />

            <h3>Deployment Ready</h3>

            <p>
              The application can be easily deployed on Vercel, Netlify, or any
              modern hosting platform.
            </p>
          </div>
        </div>
      </section>
      {/* ================= TESTIMONIAL SECTION ================= */}

      <section className="testimonial-section">
        <div className="section-header">
          <span className="section-tag">Feedback</span>

          <h2>What Makes This Project Strong?</h2>

          <p>
            This SPA is designed to clearly show frontend development skills
            during internship review.
          </p>
        </div>

        <div className="testimonial-card">
          <p>
            “This project demonstrates clean React structure, smooth navigation,
            responsive UI, reusable components, and professional design.”
          </p>

          <div className="testimonial-user">
            <div className="user-avatar">A</div>

            <div>
              <h4>Ayush</h4>
              <span>Frontend Developer Intern</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section className="cta-section">
        <h2>Ready to Explore the Project?</h2>

        <p>
          Navigate through pages and experience smooth React routing with a
          modern responsive interface.
        </p>

        <button className="primary-btn">
          Start Exploring <FaArrowRight />
        </button>
      </section>
    </>
  );
}

export default Home;
