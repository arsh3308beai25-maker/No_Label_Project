import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    setSubscribed(true);
    setEmail('');
    
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-brand-col">
          <h3 className="footer-logo">[ no.label ]</h3>
          <p className="footer-tagline">Premium minimal streetwear essentials. Crafted with pure intention.</p>
        </div>

        <div className="footer-news-col">
          <h4>Stay Updated</h4>
          <p>Join the NoLabel circle. Early access to limited drops.</p>
          {subscribed ? (
            <p className="subscription-success">Thank you for subscribing!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-submit-btn">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} NoLabel Inc. All rights reserved.</p>
        <div className="footer-legal-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
