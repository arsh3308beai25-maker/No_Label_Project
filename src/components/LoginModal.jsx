import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import InputField from './InputField';

const LoginModal = () => {
  const { isLoginModalOpen, closeLoginModal, login } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});

  if (!isLoginModalOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    login(formData.name.trim(), formData.email.trim());
    setFormData({ name: '', email: '' });
  };

  return (
    <div className="modal-overlay" onClick={closeLoginModal}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Log In to NoLabel</h3>
          <button className="close-modal-btn" onClick={closeLoginModal}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <p className="login-prompt">
            Sign in with your details to access your account profile and orders.
          </p>

          <InputField
            label="Full Name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. John Doe"
            error={errors.name}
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

          <button type="submit" className="login-submit-btn">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
