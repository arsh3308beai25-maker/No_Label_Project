import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import SizeChartModal from './components/SizeChartModal';
import LoginModal from './components/LoginModal';
import HomePage from './pages/HomePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CheckoutPage from './pages/CheckoutPage';
import AboutPage from './pages/AboutPage';
import { MOCK_PRODUCTS } from './data/products';
import './App.css';

function App() {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
  const [activeSizeProduct, setActiveSizeProduct] = useState(null);

  const handleOpenSizeChart = (product) => {
    setActiveSizeProduct(product);
    setIsSizeChartOpen(true);
  };

  const handleCloseSizeChart = () => {
    setIsSizeChartOpen(false);
    setActiveSizeProduct(null);
  };

  useEffect(() => {
    if (totalCartCount > 0) {
      document.title = `[no.label] Bag (${totalCartCount})`;
    } else {
      document.title = `[no.label] Premium Minimal Essentials`;
    }
  }, [totalCartCount]);

  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    setIsSidebarOpen(false);
    navigate('/');
  };

  return (
    <div className="app-layout">
      <Navbar
        onCartOpen={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onMenuClick={() => setIsSidebarOpen(true)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              products={MOCK_PRODUCTS}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              sortBy={sortBy}
              setSortBy={setSortBy}
              onOpenSizeChart={handleOpenSizeChart}
              onOpenCart={() => setIsCartOpen(true)}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetailsPage
              onOpenSizeChart={handleOpenSizeChart}
              onOpenCart={() => setIsCartOpen(true)}
            />
          }
        />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      <LoginModal />

      <SizeChartModal
        isOpen={isSizeChartOpen}
        onClose={handleCloseSizeChart}
        product={activeSizeProduct}
      />

      {isSidebarOpen && (
        <div className="modal-overlay" onClick={() => setIsSidebarOpen(false)}>
          <div className="sidebar-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="sidebar-header">
              <h3>[ Menu ]</h3>
              <button className="close-modal-btn" onClick={() => setIsSidebarOpen(false)}>
                &times;
              </button>
            </div>

            <div className="sidebar-body">
              <nav className="sidebar-nav">
                <ul>
                  <li>
                    <Link
                      to="/"
                      onClick={() => setIsSidebarOpen(false)}
                      className="sidebar-nav-link"
                    >
                      Store Home
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCategorySelect('All')}
                      className={`sidebar-nav-link ${activeCategory === 'All' ? 'active-link' : ''}`}
                    >
                      All Collections
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCategorySelect('T-shirts')}
                      className={`sidebar-nav-link ${activeCategory === 'T-shirts' ? 'active-link' : ''}`}
                    >
                      NoLabel T-Shirts
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleCategorySelect('Jeans')}
                      className={`sidebar-nav-link ${activeCategory === 'Jeans' ? 'active-link' : ''}`}
                    >
                      NoLabel Jeans
                    </button>
                  </li>
                  <li className="sidebar-divider-item"></li>
                  <li>
                    <Link
                      to="/checkout"
                      onClick={() => setIsSidebarOpen(false)}
                      className="sidebar-nav-link"
                    >
                      Secure Checkout
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      onClick={() => setIsSidebarOpen(false)}
                      className="sidebar-nav-link"
                    >
                      About & Engineering Portfolio
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="sidebar-footer">
              <p>&copy; {new Date().getFullYear()} NoLabel Inc. • FEE-II</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
