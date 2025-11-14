import React from 'react';
import styles from './Input.module.css';

const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  error = null,
  helpText = null,
  size = 'medium',
  icon: Icon = null,
  className = '',
  ...props
}) => {
  const inputClasses = [
    styles.input,
    styles[size],
    error && styles.error,
    Icon && styles.inputWithIcon,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.inputContainer}>
      {label && (
        <label className={styles.inputLabel}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div className={styles.inputWrapper}>
        {Icon && <Icon size={18} className={styles.inputIcon} />}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={inputClasses}
          {...props}
        />
      </div>

      {error && (
        <div className={styles.inputError}>
          {/* Ícone de erro pode ser adicionado aqui */}
          {error}
        </div>
      )}

      {helpText && !error && (
        <div className={styles.inputHelp}>
          {helpText}
        </div>
      )}
    </div>
  );
};

export default Input;