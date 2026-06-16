'use client';

import clsx from 'clsx';
import * as styles from './profile.css';

type ProfileFieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className' | 'id'> & {
  id: string;
  label: string;
  error?: string;
};

export default function ProfileField({
  id,
  label,
  error,
  readOnly,
  placeholder,
  onChange,
  ...inputRest
}: ProfileFieldProps) {
  return (
    <fieldset className={styles.fieldFieldset}>
      <label className={styles.fieldLabel} htmlFor={id}>
        {label}
      </label>
      <div
        className={clsx(
          styles.fieldBox,
          readOnly ? styles.fieldBoxReadonly : undefined,
          error ? styles.fieldBoxError : undefined,
        )}
      >
        <input
          id={id}
          className={styles.fieldInput}
          placeholder={placeholder}
          readOnly={readOnly}
          tabIndex={readOnly ? -1 : undefined}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={onChange}
          {...inputRest}
        />
      </div>
      {error ? (
        <p id={`${id}-error`} className={styles.fieldFieldError} role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
