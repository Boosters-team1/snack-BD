'use client';

import { forwardRef, useState } from 'react';
import clsx from 'clsx';
import { VisibilityOffIcon, VisibilityOnIcon } from '@/components/icons/VisibilityIcons';
import * as styles from './input.css';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  showPasswordToggle?: boolean;
  containerClassName?: string;
  /** When set, drives floating label + password toggle visibility (use with react-hook-form `watch`) */
  floatActive?: boolean;
};

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    type = 'text',
    showPasswordToggle = false,
    containerClassName,
    className,
    value,
    onChange,
    floatActive,
    ...props
  },
  ref,
) {
  const [visible, setVisible] = useState(false);
  const [internal, setInternal] = useState('');
  const controlled = value !== undefined;
  const current = controlled ? String(value) : internal;
  const hasValue = floatActive ?? Boolean(current);
  const actualType = type === 'password' && showPasswordToggle ? (visible ? 'text' : 'password') : type;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!controlled && floatActive === undefined) {
      setInternal(e.target.value);
    }
    onChange?.(e);
  };

  const inputValueProps = controlled ? { value } : {};

  return (
    <div className={clsx(styles.wrap, containerClassName)}>
      <div
        className={clsx(
          styles.row,
          type === 'password' && showPasswordToggle ? styles.rowPassword : undefined,
          error ? styles.rowError : undefined,
        )}
      >
        {label ? (
          <label
            htmlFor={props.id}
            className={clsx(styles.label, hasValue ? styles.labelFloating : styles.labelHidden)}
          >
            {label}
          </label>
        ) : null}
        <div className={clsx(type === 'password' && showPasswordToggle ? styles.inner : undefined)}>
          <input
            {...props}
            ref={ref}
            type={actualType}
            {...inputValueProps}
            onChange={handleChange}
            className={clsx(
              styles.input,
              actualType === 'password' && !visible ? styles.inputPasswordMasked : undefined,
              className,
            )}
          />
        </div>
        {type === 'password' && showPasswordToggle ? (
          <button
            type="button"
            className={clsx(styles.toggle, hasValue ? styles.toggleVisible : undefined)}
            onClick={() => { setVisible((v) => !v); }}
            tabIndex={-1}
            aria-label={visible ? '비밀번호 숨기기' : '비밀번호 보기'}
          >
            {visible ? <VisibilityOnIcon /> : <VisibilityOffIcon />}
          </button>
        ) : null}
      </div>
      {error ? <p className={styles.errText}>{error}</p> : null}
    </div>
  );
});

export default Input;
