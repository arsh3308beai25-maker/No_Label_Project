import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';

const ANNOUNCEMENTS = [
  'FREE SHIPPING ON ORDERS ABOVE ₹1999',
  'USE CODE: NEW10 TO GET 10% OFF YOUR FIRST ORDER',
  'MEGA OFFER: BUY 2 GET 1 FREE (DEDUCTED AUTOMATICALLY IN CART)'
];

const Navbar = ({
  onCartOpen,
  searchQuery,
  setSearchQuery,
  onMenuClick,
}) => {
  const [currentAnn, setCurrentAnn] = useState(0);
  const navigate = useNavigate();
  const { user, logout, openLoginModal } = useAuth();
  
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handlePrevAnnouncement = () => {
    setCurrentAnn((prev) => (prev === 0 ? ANNOUNCEMENTS.length - 1 : prev - 1));
  };

  const handleNextAnnouncement = () => {
    setCurrentAnn((prev) => (prev === ANNOUNCEMENTS.length - 1 ? 0 : prev + 1));
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    if (setSearchQuery) {
      setSearchQuery(val);
    }
  };

  return (
    <header className="navbar">
      <div className="announcement-bar">
        <button 
          className="announcement-arrow" 
          onClick={handlePrevAnnouncement}
          aria-label="Previous announcement"
        >
          &#10094;
        </button>
        <div className="announcement-text">
          {ANNOUNCEMENTS[currentAnn]}
        </div>
        <button 
          className="announcement-arrow" 
          onClick={handleNextAnnouncement}
          aria-label="Next announcement"
        >
          &#10095;
        </button>
      </div>

      <div className="navbar-container">
        <div className="nav-left">
          <button 
            className="menu-toggle-btn" 
            onClick={onMenuClick}
            aria-label="Menu"
          >
            <svg viewBox="0 0 100 80" width="20" height="20" className="hamburger-svg">
              <rect width="100" height="12" fill="currentColor"></rect>
              <rect y="30" width="80" height="12" fill="currentColor"></rect>
              <rect y="60" width="100" height="12" fill="currentColor"></rect>
            </svg>
          </button>

          <nav className="desktop-nav-links">
            <Link to="/" className="desktop-link">Store</Link>
            <Link to="/about" className="desktop-link">About</Link>
            <Link to="/checkout" className="desktop-link">Checkout</Link>
          </nav>
        </div>

        <div className="nav-center">
          <Link to="/" className="logo">
            [ no.label ]
          </Link>
        </div>

        <div className="nav-right">
          <div className="nav-search-wrapper">
            <svg className="search-icon-svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery || ''}
              onChange={handleSearchChange}
              onFocus={() => {
                if (window.location.pathname !== '/') {
                  navigate('/');
                }
              }}
              className="nav-search-input"
            />
            {searchQuery && (
              <button className="nav-clear-search" onClick={() => setSearchQuery('')}>
                &times;
              </button>
            )}
          </div>

          <div className="account-menu">
            {user ? (
              <div className="user-greeting-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.85rem' }}>
                <span className="user-greeting">Hi, <strong>{user.name}</strong>!</span>
                <button 
                  onClick={logout} 
                  className="logout-link-btn"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.8rem', textDecoration: 'underline', color: 'var(--text-secondary)', padding: 0 }}
                >
                  Log Out
                </button>
              </div>
            ) : (
              <button 
                className="login-btn" 
                onClick={openLoginModal}
                aria-label="Account Profile"
              >
                <svg className="user-icon-svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </button>
            )}
          </div>

          <button className="cart-btn-nav" onClick={onCartOpen} aria-label="Open Shopping Bag">
            <svg className="bag-icon-svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            {cartCount > 0 && <span className="cart-count-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
