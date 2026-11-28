import React from 'react';

const InputField = ({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
  autoComplete
}) => {
  const inputId = id || name;

  return (
    <div className={`input-field-group ${error ? 'has-error' : ''}`}>
      {label && (
        <label htmlFor={inputId} className="input-field-label">
          {label} {required && <span className="required-star">*</span>}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        className={`input-field-control ${error ? 'input-error' : ''}`}
      />
      {error && <span className="input-field-error-msg">{error}</span>}
    </div>
  );
};

export default InputField;
