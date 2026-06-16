'use client';

import { useState } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import clsx from 'clsx';
import FormErrorMessage from '@/components/form/FormErrorMessage';
import { VisibilityOffIcon, VisibilityOnIcon } from '@/components/icons/VisibilityIcons';
import * as loginStyles from '@/app/(auth)/login/login.css';

interface Props {
  id: string;
  label: string;
  placeholder: string;
  autoComplete?: string;
  errorMessage?: string;
  hasValue: boolean;
  registration: UseFormRegisterReturn;
  showAriaLabel?: string;
  hideAriaLabel?: string;
}

export default function PasswordVisibilityField({
  id,
  label,
  placeholder,
  autoComplete = 'new-password',
  errorMessage,
  hasValue,
  registration,
  showAriaLabel = '비밀번호 보기',
  hideAriaLabel = '비밀번호 숨기기',
}: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={loginStyles.fieldCol}>
      <label htmlFor={id} className={loginStyles.fieldLabel}>
        {label}
      </label>
      <div
        className={clsx(
          loginStyles.passwordRow,
          errorMessage ? loginStyles.passwordRowError : undefined,
        )}
      >
        <div className={loginStyles.passwordCol}>
          <input
            {...registration}
            id={id}
            type={visible ? 'text' : 'password'}
            autoComplete={autoComplete}
            placeholder={placeholder}
            className={clsx(
              loginStyles.textInput,
              visible ? undefined : loginStyles.textInputMasked,
            )}
          />
        </div>
        <button
          type="button"
          className={clsx(loginStyles.eyeBtn, hasValue ? loginStyles.eyeBtnOn : undefined)}
          onClick={() => {
            setVisible((v) => !v);
          }}
          aria-label={visible ? hideAriaLabel : showAriaLabel}
        >
          {visible ? <VisibilityOnIcon /> : <VisibilityOffIcon />}
        </button>
      </div>
      <FormErrorMessage message={errorMessage} />
    </div>
  );
}
