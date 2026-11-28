import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  removeFromCart,
  updateQuantity,
  applyCoupon,
  removeCoupon
} from '../store/cartSlice';

const CartDrawer = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: cartItems, appliedCoupon } = useSelector((state) => state.cart);

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const allPrices = [];
  cartItems.forEach((item) => {
    for (let i = 0; i < item.quantity; i++) {
      allPrices.push(item.product.price);
    }
  });
  
  allPrices.sort((a, b) => a - b);
  
  const freeItemsCount = Math.floor(allPrices.length / 3);
  const buy2Get1Discount = allPrices.slice(0, freeItemsCount).reduce((sum, p) => sum + p, 0);

  const amountAfterPromo = subtotal - buy2Get1Discount;
  const couponDiscount = appliedCoupon === 'NEW10' ? amountAfterPromo * 0.1 : 0;

  const totalDiscount = buy2Get1Discount + couponDiscount;

  const shippingThreshold = 1999;
  const netTotal = subtotal - totalDiscount;
  const shippingCost = subtotal === 0 ? 0 : netTotal >= shippingThreshold ? 0 : 99;
  
  const finalTotal = netTotal + shippingCost;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    if (couponInput.trim().toUpperCase() === 'NEW10') {
      dispatch(applyCoupon('NEW10'));
      setCouponInput('');
    } else {
      setCouponError('Invalid promo code. Try "NEW10".');
    }
  };

  const handleProceedToCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <div className={`cart-drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>

        <div className="cart-drawer-header">
          <h2>Your Bag ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</h2>
          <button className="close-drawer-btn" onClick={onClose} aria-label="Close Cart">
            &times;
          </button>
        </div>

        <div className="cart-drawer-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart-view">
              <p>Your bag is empty.</p>
              <span className="empty-cart-subtext">Add some minimal essentials to get started.</span>
              <button className="continue-shopping-btn" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => {
                const { id, name, price, category, image } = item.product;
                const { size, quantity } = item;
                const itemSubtotal = price * quantity;

                return (
                  <div className="cart-item" key={`${id}-${size}`}>
                    <img src={image} alt={name} className="cart-item-image" />
                    
                    <div className="cart-item-details">
                      <span className="cart-item-category">{category}</span>
                      <h4 className="cart-item-name">{name}</h4>
                      <span className="cart-item-size-badge">Size: {size}</span>
                      <span className="cart-item-price">₹{price.toLocaleString('en-IN')} each</span>
                    </div>

                    <div className="cart-item-actions">
                      <div className="quantity-controller">
                        <button
                          onClick={() => dispatch(updateQuantity({ productId: id, size, newQuantity: quantity - 1 }))}
                          className="qty-btn"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="qty-val">{quantity}</span>
                        <button
                          onClick={() => dispatch(updateQuantity({ productId: id, size, newQuantity: quantity + 1 }))}
                          className="qty-btn"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      
                      <button
                        onClick={() => dispatch(removeFromCart({ productId: id, size }))}
                        className="remove-item-btn"
                        aria-label="Remove item"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="cart-item-subtotal">
                      ₹{itemSubtotal.toLocaleString('en-IN')}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">

            <div className="coupon-section">
              {appliedCoupon ? (
                <div className="applied-coupon-badge">
                  <span>Code Applied: <strong>{appliedCoupon}</strong> (10% Off)</span>
                  <button className="remove-coupon-btn" onClick={() => dispatch(removeCoupon())}>
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="coupon-form">
                  <input
                    type="text"
                    placeholder="Enter Coupon (e.g. NEW10)"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      setCouponError('');
                    }}
                    className="coupon-input"
                  />
                  <button type="submit" className="coupon-submit-btn">
                    Apply
                  </button>
                </form>
              )}
              {couponError && <p className="coupon-error-text">{couponError}</p>}
            </div>

            <div className="summary-line">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>

            {buy2Get1Discount > 0 && (
              <div className="summary-line promo-line">
                <span>Buy 2 Get 3 Free Discount</span>
                <span>-₹{buy2Get1Discount.toLocaleString('en-IN')}</span>
              </div>
            )}

            {couponDiscount > 0 && (
              <div className="summary-line promo-line">
                <span>Promo Code ({appliedCoupon})</span>
                <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}
            
            <div className="summary-line">
              <span>Shipping</span>
              <span>
                {shippingCost === 0 ? (
                  <strong className="free-shipping">FREE</strong>
                ) : (
                  `₹${shippingCost}`
                )}
              </span>
            </div>
            
            {netTotal < shippingThreshold && (
              <p className="shipping-hint">
                Add <strong>₹{(shippingThreshold - netTotal).toFixed(0)}</strong> more for free shipping!
              </p>
            )}

            <div className="summary-line total-line">
              <span>Total</span>
              <span>₹{finalTotal.toLocaleString('en-IN')}</span>
            </div>

            <button 
              className="checkout-btn" 
              onClick={handleProceedToCheckout}
            >
              Proceed to Checkout &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
