import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart, onOpenSizeChart }) => {
  const { id, name, category, price, image, desc } = product;
  const [selectedSize, setSelectedSize] = useState('M');
  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <div className="product-card">
      <Link to={`/product/${id}`} className="product-image-wrapper">
        <img src={image} alt={name} className="product-image" loading="lazy" />
      </Link>
      
      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-name">
          <Link to={`/product/${id}`} className="product-title-link">
            {name}
          </Link>
        </h3>
        <p className="product-desc">{desc}</p>

        <div className="product-size-section">
          <div className="size-header">
            <span className="size-label">Select Size</span>
            <button 
              type="button" 
              className="size-guide-link" 
              onClick={() => onOpenSizeChart(product)}
            >
              [ size.guide ]
            </button>
          </div>
          
          <div className="size-selectors">
            {sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                className={`size-tag-btn ${selectedSize === sz ? 'selected' : ''}`}
                onClick={() => setSelectedSize(sz)}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        <div className="product-footer">
          <span className="product-price">₹{price.toLocaleString('en-IN')}</span>
          <button
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product, selectedSize)}
            aria-label={`Add ${name} in size ${selectedSize} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
