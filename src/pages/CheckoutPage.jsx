import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import { checkoutOrder, resetOrderStatus } from '../store/cartSlice';

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const {
    items: cartItems,
    appliedCoupon,
    discountPercent,
    status,
    error,
    lastOrder
  } = useSelector((state) => state.cart);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        email: prev.email || user.email || ''
      }));
    }
  }, [user]);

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

  const netTotal = subtotal - totalDiscount;
  const shippingThreshold = 1999;
  const shippingCost = subtotal === 0 ? 0 : netTotal >= shippingThreshold ? 0 : 99;
  const finalTotal = netTotal + shippingCost;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    const phoneRegex = /^[0-9]{10}$/;
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone) {
      newErrors.phone = '10-digit mobile number is required';
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phone = 'Mobile number must be exactly 10 digits';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Street address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    const pincodeRegex = /^[0-9]{6}$/;
    const cleanPincode = formData.pincode.replace(/\D/g, '');
    if (!cleanPincode) {
      newErrors.pincode = '6-digit PIN code is required';
    } else if (!pincodeRegex.test(cleanPincode)) {
      newErrors.pincode = 'PIN code must be exactly 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    const orderPayload = {
      name: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: `${formData.address.trim()}, ${formData.city.trim()} - ${formData.pincode.trim()}`,
      paymentMethod: formData.paymentMethod,
      totalAmount: finalTotal,
      items: cartItems.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        size: item.size,
        price: item.product.price,
        quantity: item.quantity
      }))
    };

    dispatch(checkoutOrder(orderPayload));
  };

  if (status === 'succeeded' && lastOrder) {
    return (
      <div className="checkout-success-container">
        <div className="success-receipt-card">
          <div className="success-icon-badge">&check;</div>
          <h2>Order Confirmed!</h2>
          <p className="order-id-label">
            Order Reference: <strong>{lastOrder.orderId}</strong>
          </p>
          <p className="success-subtext">
            Thank you, <strong>{lastOrder.customer.name}</strong>. A confirmation has been sent to <em>{lastOrder.customer.email}</em>.
          </p>

          <div className="receipt-details-box">
            <div className="receipt-row">
              <span>Date:</span>
              <span>{lastOrder.date}</span>
            </div>
            <div className="receipt-row">
              <span>Delivery Address:</span>
              <span>{lastOrder.customer.address}</span>
            </div>
            <div className="receipt-row">
              <span>Payment Mode:</span>
              <span>{lastOrder.customer.paymentMethod === 'cod' ? 'Cash on Delivery (Verified)' : 'Card Simulation'}</span>
            </div>
            <div className="receipt-row total-highlight">
              <span>Total Paid:</span>
              <span>₹{lastOrder.totalAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="receipt-items-preview">
            <h4>Ordered Items ({lastOrder.items.length})</h4>
            <ul>
              {lastOrder.items.map((it, idx) => (
                <li key={idx}>
                  <span>{it.name} [{it.size}] &times; {it.quantity}</span>
                  <span>₹{(it.price * it.quantity).toLocaleString('en-IN')}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            to="/"
            onClick={() => dispatch(resetOrderStatus())}
            className="continue-btn-receipt"
          >
            Continue Shopping &rarr;
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty-container">
        <h2>Your Bag is Empty</h2>
        <p>Please select some items from the catalog before checking out.</p>
        <Link to="/" className="back-to-shop-btn">
          &larr; Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-page-container">
      <div className="checkout-header-banner">
        <h1>SECURE CHECKOUT</h1>
        <p>Review your items and enter shipping details to complete your order.</p>
      </div>

      <div className="checkout-grid-layout">
        <div className="checkout-form-column">
          <form onSubmit={handleSubmit} className="checkout-form" noValidate>
            <div className="form-section-block">
              <h2 className="form-section-title">1. Contact & Customer Details</h2>
              <div className="form-row-two-col">
                <InputField
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  error={errors.fullName}
                  required
                />
                <InputField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. john@example.com"
                  error={errors.email}
                  required
                />
              </div>

              <InputField
                label="Mobile Phone Number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                error={errors.phone}
                required
              />
            </div>

            <div className="form-section-block">
              <h2 className="form-section-title">2. Shipping Address</h2>
              <InputField
                label="Street Address / Flat No."
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="e.g. 102 Green Heights, MG Road"
                error={errors.address}
                required
              />

              <div className="form-row-two-col">
                <InputField
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Mumbai"
                  error={errors.city}
                  required
                />
                <InputField
                  label="PIN Code"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                  error={errors.pincode}
                  required
                />
              </div>
            </div>

            <div className="form-section-block">
              <h2 className="form-section-title">3. Payment Method</h2>
              <div className="payment-options-group">
                <label className={`payment-option-card ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                  />
                  <div className="payment-label-info">
                    <strong>Cash on Delivery (COD)</strong>
                    <span>Pay in cash or UPI when your parcel arrives</span>
                  </div>
                </label>

                <label className={`payment-option-card ${formData.paymentMethod === 'card' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                  />
                  <div className="payment-label-info">
                    <strong>Online Card Simulation</strong>
                    <span>Sandbox simulated instant debit/credit transaction</span>
                  </div>
                </label>
              </div>
            </div>

            {error && <div className="checkout-error-banner">{error}</div>}

            <button
              type="submit"
              className="place-order-submit-btn"
              disabled={status === 'loading'}
            >
              {status === 'loading'
                ? 'Validating & Processing Order...'
                : `Confirm Order • ₹${finalTotal.toLocaleString('en-IN')}`}
            </button>
          </form>
        </div>

        <div className="checkout-summary-column">
          <div className="checkout-order-summary-card">
            <h3>Order Summary ({cartItems.reduce((acc, i) => acc + i.quantity, 0)} items)</h3>

            <div className="summary-items-list">
              {cartItems.map((item) => (
                <div className="summary-item-row" key={`${item.product.id}-${item.size}`}>
                  <img src={item.product.image} alt={item.product.name} />
                  <div className="summary-item-text">
                    <h4>{item.product.name}</h4>
                    <span className="summary-size">Size: {item.size} • Qty: {item.quantity}</span>
                  </div>
                  <span className="summary-item-price">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="checkout-price-calculations">
              <div className="calc-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              {buy2Get1Discount > 0 && (
                <div className="calc-row promo-highlight">
                  <span>Buy 2 Get 1 Free</span>
                  <span>-₹{buy2Get1Discount.toLocaleString('en-IN')}</span>
                </div>
              )}

              {couponDiscount > 0 && (
                <div className="calc-row promo-highlight">
                  <span>Coupon Discount ({appliedCoupon})</span>
                  <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="calc-row">
                <span>Shipping</span>
                <span>
                  {shippingCost === 0 ? (
                    <strong className="free-shipping-tag">FREE</strong>
                  ) : (
                    `₹${shippingCost}`
                  )}
                </span>
              </div>

              <div className="calc-row total-final-row">
                <span>Total Amount</span>
                <span>₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="checkout-guarantee-note">
              <span>&check; 100% Genuine Cotton • Zero Branding Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
