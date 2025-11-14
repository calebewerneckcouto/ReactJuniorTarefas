import React from 'react';
import styles from './Button.module.css';

const Button = ({ 
  onClick, 
  children, 
  variant = "primary", 
  size = "medium",
  disabled = false,
  loading = false,
  className = "",
  type = "button",
  ...props 
}) => {
  const sizeClass = {
    small: styles.small,
    medium: "",
    large: styles.large
  }[size];

  const buttonClass = `
    ${styles.button} 
    ${styles[variant]} 
    ${sizeClass} 
    ${loading ? styles.loading : ''}
    ${className}
  `.trim();

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={buttonClass}
      {...props}
    >
      {loading ? 'Carregando...' : children}
    </button>
  );
};

export default Button;