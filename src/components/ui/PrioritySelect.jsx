import React from 'react';
import styles from './Select.module.css';

const PrioritySelect = ({
  label,
  value,
  onChange,
  options = [],
  required = false,
  disabled = false,
  error = null,
  helpText = null,
  size = 'medium',
  icon: Icon = null,
  className = '',
  placeholder = 'Selecione uma opção',
  ...props
}) => {
  const selectClasses = [
    styles.select,
    styles[size],
    error && styles.error,
    Icon && styles.selectWithIcon,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.selectContainer}>
      {label && (
        <label className={styles.selectLabel}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div className={styles.selectWrapper}>
        {Icon && <Icon size={18} className={styles.selectIcon} />}
        <select
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={selectClasses}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className={styles.selectError}>
          {error}
        </div>
      )}

      {helpText && !error && (
        <div className={styles.selectHelp}>
          {helpText}
        </div>
      )}
    </div>
  );
};

export default PrioritySelect;