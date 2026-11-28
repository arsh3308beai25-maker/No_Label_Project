import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        
        <div className="hero-text-col">
          <div className="badge-tag">NEW ARRIVALS</div>
          <h1 className="hero-title">ESSENTIALS WITHOUT THE BRANDING.</h1>
          <p className="hero-subtitle">
            Premium streetwear denim and basics. Sourced sustainably, designed to last, labeled with nothing.
          </p>

          <ul className="hero-features-list">
            <li>
              <span className="check-icon">&#10003;</span> Zero External Labels (No Tags)
            </li>
            <li>
              <span className="check-icon">&#10003;</span> Organic Heavyweight Fabrics (280GSM+)
            </li>
            <li>
              <span className="check-icon">&#10003;</span> Consciously Crafted in India
            </li>
          </ul>

          <a href="#shop" className="hero-cta">
            Shop the Drop &rarr;
          </a>
        </div>

        <div className="hero-image-col">
          <div className="hero-image-frame">
            <img 
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&auto=format&fit=crop&q=80" 
              alt="NoLabel blank garments catalog preview" 
              className="hero-image"
            />
            <div className="frame-overlay-tag">ESTD. 2026</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
