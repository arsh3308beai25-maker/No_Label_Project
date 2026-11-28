import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { MOCK_PRODUCTS } from '../data/products';
import { addToCart } from '../store/cartSlice';

const ProductDetailsPage = ({ onOpenSizeChart, onOpenCart }) => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = MOCK_PRODUCTS.find((p) => p.id === parseInt(id, 10));
  const [selectedSize, setSelectedSize] = useState('M');
  const [addedMessage, setAddedMessage] = useState(false);

  const sizes = ['S', 'M', 'L', 'XL'];

  if (!product) {
    return (
      <div className="product-not-found-container">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist or has been removed.</p>
        <Link to="/" className="back-to-shop-btn">
          &larr; Return to Storefront
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    dispatch(addToCart({ product, size: selectedSize }));
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2500);
    if (onOpenCart) {
      onOpenCart();
    }
  };

  return (
    <div className="product-details-container">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span className="crumb-separator">/</span>
        <span className="crumb-category">{product.category}</span>
        <span className="crumb-separator">/</span>
        <span className="crumb-current">{product.name}</span>
      </nav>

      <div className="product-details-layout">
        <div className="product-details-image-col">
          <div className="main-image-frame">
            <img src={product.image} alt={product.name} className="detail-hero-image" />
          </div>
        </div>

        <div className="product-details-info-col">
          <span className="detail-badge">{product.category} • In Stock</span>
          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-price">₹{product.price.toLocaleString('en-IN')}</p>
          <span className="tax-inclusive-tag">Inclusive of all taxes</span>

          <div className="detail-divider"></div>

          <div className="detail-desc-box">
            <h3>Description</h3>
            <p>{product.desc}</p>
            <ul className="detail-specs-list">
              <li>100% sustainably sourced premium cotton</li>
              <li>Pre-shrunk fabric to prevent post-wash shrinkage</li>
              <li>Zero exterior labels, tags, or disruptive logos</li>
              <li>Ethically crafted in Tiruppur, India</li>
            </ul>
          </div>

          <div className="detail-size-picker-section">
            <div className="size-picker-header">
              <span className="picker-label">Select Size</span>
              <button
                type="button"
                className="size-guide-link"
                onClick={() => onOpenSizeChart && onOpenSizeChart(product)}
              >
                [ size.guide ]
              </button>
            </div>

            <div className="detail-size-buttons">
              {sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`detail-size-btn ${selectedSize === sz ? 'active' : ''}`}
                  onClick={() => setSelectedSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="detail-actions">
            <button className="detail-add-btn" onClick={handleAdd}>
              Add to Bag • ₹{product.price.toLocaleString('en-IN')}
            </button>
            {addedMessage && (
              <span className="added-confirmation-pill">
                &check; Added to bag ({selectedSize})
              </span>
            )}
          </div>

          <div className="trust-features-grid">
            <div className="trust-feature-item">
              <strong>Free Shipping</strong>
              <span>On all orders above ₹1,999</span>
            </div>
            <div className="trust-feature-item">
              <strong>Easy Returns</strong>
              <span>7-day doorstep exchange guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
