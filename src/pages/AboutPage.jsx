import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="about-page-container">
      <div className="about-hero-section">
        <span className="about-subtitle">ABOUT THE PROJECT & BRAND</span>
        <h1 className="about-title">[ NO.LABEL ]</h1>
        <p className="about-lead">
          India's ultimate blank label essentials. Zero disruptive branding, heavyweight sustainable fabrics, and modern street tailoring.
        </p>
      </div>

      <div className="about-grid-content">
        <div className="about-story-card">
          <h2>Brand Philosophy</h2>
          <p>
            NoLabel was established with a clear mandate: eliminate the markup of flashy logos and unnecessary branding. 
            Every garment in our catalog focuses exclusively on heavyweight 280–320 GSM organic fabrics, reinforced stitching, 
            and modern drop-shoulder tailoring designed to outlast fast-fashion cycles.
          </p>
          <div className="about-stats-row">
            <div className="stat-box">
              <strong>24+</strong>
              <span>Unique Custom Cuts</span>
            </div>
            <div className="stat-box">
              <strong>100%</strong>
              <span>Organic Indian Cotton</span>
            </div>
            <div className="stat-box">
              <strong>0%</strong>
              <span>Exterior Branding</span>
            </div>
          </div>
        </div>

        <div className="about-portfolio-card">
          <h2>Engineering & Architecture Portfolio</h2>
          <p className="portfolio-subheading">
            Front End Engineering-II (25CSE0203) - Evaluation-II Showcase
          </p>
          
          <div className="tech-badge-container">
            <span className="tech-badge">React 19</span>
            <span className="tech-badge">React Router v7</span>
            <span className="tech-badge">Redux Toolkit</span>
            <span className="tech-badge">Context API</span>
            <span className="tech-badge">Async Thunks</span>
            <span className="tech-badge">Form Validation</span>
            <span className="tech-badge">CSS Grid & Flexbox</span>
          </div>

          <div className="architecture-breakdown-list">
            <div className="arch-item">
              <h4>1. Multi-Page SPA Routing (React Router)</h4>
              <p>
                Seamless client-side navigation using <code>react-router-dom</code> with dynamic URL parameters 
                (<code>/product/:id</code>), query filters, and programmatic redirects without page reloads.
              </p>
            </div>

            <div className="arch-item">
              <h4>2. Redux Toolkit Architecture</h4>
              <p>
                Centralized global shopping cart state configured with <code>configureStore</code>, 
                clean reducers inside <code>createSlice</code>, and <code>createAsyncThunk</code> for 
                asynchronous order simulation with pending, fulfilled, and rejected handling.
              </p>
            </div>

            <div className="arch-item">
              <h4>3. Context API & Persistent Session</h4>
              <p>
                Global user authentication managed by <code>AuthContext</code> and custom <code>useAuth()</code> hook, 
                persisting login state automatically to <code>localStorage</code>.
              </p>
            </div>

            <div className="arch-item">
              <h4>4. Reusable Form Handling</h4>
              <p>
                Reusable <code>&lt;InputField&gt;</code> components with controlled state, real-time input sanitization, 
                and comprehensive regular expression validation for emails, phone numbers, and PIN codes.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="about-cta-banner">
        <h3>Ready to experience the essentials?</h3>
        <Link to="/" className="about-shop-btn">
          Explore The Collection &rarr;
        </Link>
      </div>
    </div>
  );
};

export default AboutPage;
