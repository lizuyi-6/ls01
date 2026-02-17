import React, { useState, useRef, useCallback } from 'react';
import './NebulaInput.css';

export interface NebulaInputProps {
  type?: 'text' | 'password' | 'email' | 'number' | 'search';
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  label?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  autoFocus?: boolean;
  maxLength?: number;
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'nebula';
  glowColor?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  onChange?: (value: string, e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
  inputClassName?: string;
}

export const NebulaInput: React.FC<NebulaInputProps> = ({
  type = 'text',
  value,
  defaultValue,
  placeholder,
  label,
  helperText,
  error,
  disabled = false,
  required = false,
  autoFocus = false,
  maxLength,
  size = 'medium',
  variant = 'nebula',
  glowColor = '#6b4c9a',
  prefix,
  suffix,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  className = '',
  inputClassName = '',
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue || '');
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const hasError = !!error;
  const showGlow = isFocused && !disabled && variant === 'nebula';

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(newValue, e);
    },
    [isControlled, onChange]
  );

  const handleFocus = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    },
    [onFocus]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    },
    [onBlur]
  );

  const wrapperClasses = [
    'nebula-input',
    `nebula-input--${size}`,
    `nebula-input--${variant}`,
    showGlow && 'nebula-input--glow',
    hasError && 'nebula-input--error',
    disabled && 'nebula-input--disabled',
    isFocused && 'nebula-input--focused',
    prefix && 'nebula-input--has-prefix',
    suffix && 'nebula-input--has-suffix',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={wrapperRef} className={wrapperClasses} style={{ '--glow-color': glowColor } as React.CSSProperties}>
      {label && (
        <label className="nebula-input__label">
          {label}
          {required && <span className="nebula-input__required">*</span>}
        </label>
      )}

      <div className="nebula-input__wrapper">
        {prefix && <span className="nebula-input__prefix">{prefix}</span>}

        <input
          ref={inputRef}
          type={type}
          value={currentValue}
          defaultValue={isControlled ? undefined : defaultValue}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          autoFocus={autoFocus}
          maxLength={maxLength}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={onKeyDown}
          className={`nebula-input__field ${inputClassName}`}
        />

        {suffix && <span className="nebula-input__suffix">{suffix}</span>}

        {/* 脉冲星光标 */}
        {isFocused && !disabled && (
          <span className="nebula-input__cursor-glow" />
        )}
      </div>

      {/* 星云光晕效果 */}
      {showGlow && (
        <>
          <span className="nebula-input__glow nebula-input__glow--inner" />
          <span className="nebula-input__glow nebula-input__glow--outer" />
        </>
      )}

      {(helperText || error) && (
        <p className={`nebula-input__helper ${error ? 'nebula-input__helper--error' : ''}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
};

export default NebulaInput;
