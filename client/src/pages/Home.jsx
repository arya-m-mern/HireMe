import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">🚀 Your career journey starts here</span>

          <h1>
            Build Your Future.
            <br />
            <span>Get Hired Faster.</span>
          </h1>

          <p>
            Create your professional student portfolio, discover exciting job
            opportunities, apply for internships, and connect with recruiters.
          </p>

          <div className="hero-buttons">
            <Link to="/jobs" className="primary-btn">
              Explore Jobs →
            </Link>

            <Link to="/register" className="secondary-btn">
              Create Free Account
            </Link>
          </div>

          <div className="hero-highlights">
            <span>✓ Student Portfolios</span>
            <span>✓ Job Opportunities</span>
            <span>✓ Easy Applications</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle">
            <div className="career-icon">💼</div>
            <h3>Your Dream Career</h3>
            <p>One platform. Endless opportunities.</p>
          </div>

          <div className="floating-card card-top">⭐ Build your profile</div>

          <div className="floating-card card-bottom">
            🎯 Find your next opportunity
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-heading">
          <span>WHY CHOOSE HIREME?</span>
          <h2>Everything you need to succeed</h2>
          <p>Simple tools to help students grow their careers.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>Build Your Portfolio</h3>
            <p>
              Showcase your skills, education, projects, and achievements in one
              place.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔎</div>
            <h3>Discover Jobs</h3>
            <p>
              Explore job openings and internship opportunities that match your
              interests.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📄</div>
            <h3>Apply Easily</h3>
            <p>
              Submit applications and manage your career opportunities from one
              platform.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to start your career?</h2>
        <p>Create your profile and take your first step.</p>
        <Link to="/register" className="cta-btn">
          Get Started Today →
        </Link>
      </section>

      <footer className="home-footer">
        <span>💜 HireMe</span>
        <p>© 2026 HireMe. Built for future professionals.</p>
      </footer>
    </div>
  );
}

export default Home;
