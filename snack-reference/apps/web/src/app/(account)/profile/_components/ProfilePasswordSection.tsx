'use client';

import { useState } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import clsx from 'clsx';
import { VisibilityOffIcon, VisibilityOnIcon } from '@/components/icons/VisibilityIcons';
import * as styles from './profile.css';

interface ProfilePasswordSectionProps {
  passwordRegister: UseFormRegisterReturn<'password'>;
  confirmPasswordRegister: UseFormRegisterReturn<'confirmPassword'>;
  passwordError?: string;
  confirmPasswordError?: string;
}

export default function ProfilePasswordSection({
  passwordRegister,
  confirmPasswordRegister,
  passwordError,
  confirmPasswordError,
}: ProfilePasswordSectionProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const { ref: passwordRef, ...passwordRest } = passwordRegister;
  const { ref: confirmRef, ...confirmRest } = confirmPasswordRegister;

  return (
    <>
      <fieldset className={styles.fieldFieldset} aria-label="비밀번호">
        <legend className={styles.srOnly}>비밀번호</legend>
        <label className={styles.fieldLabel} htmlFor="profile-password">
          비밀번호
        </label>
        <div className={clsx(styles.fieldBox, passwordError ? styles.fieldBoxError : undefined)}>
          <input
            id="profile-password"
            ref={passwordRef}
            type={passwordVisible ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="비밀번호를 입력해주세요."
            className={clsx(styles.fieldInput, passwordVisible ? undefined : styles.fieldInputPasswordMasked)}
            aria-invalid={passwordError ? 'true' : 'false'}
            aria-describedby={passwordError ? 'profile-password-error' : undefined}
            {...passwordRest}
          />
          <button
            type="button"
            className={styles.passwordToggle}
            tabIndex={-1}
            aria-label={passwordVisible ? '비밀번호 숨기기' : '비밀번호 보기'}
            onClick={() => {
              setPasswordVisible((v) => !v);
            }}
          >
            {passwordVisible ? (
              <VisibilityOnIcon fill="#ABABAB" />
            ) : (
              <VisibilityOffIcon fill="#ABABAB" />
            )}
          </button>
        </div>
        {passwordError ? (
          <p id="profile-password-error" className={styles.fieldFieldError} role="alert">
            {passwordError}
          </p>
        ) : null}
      </fieldset>

      <fieldset className={styles.fieldFieldset} aria-label="비밀번호 확인">
        <legend className={styles.srOnly}>비밀번호 확인</legend>
        <label className={styles.fieldLabel} htmlFor="profile-confirm-password">
          비밀번호 확인
        </label>
        <div className={clsx(styles.fieldBox, confirmPasswordError ? styles.fieldBoxError : undefined)}>
          <input
            id="profile-confirm-password"
            ref={confirmRef}
            type={confirmVisible ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="비밀번호를 다시 한 번 입력해주세요."
            className={clsx(styles.fieldInput, confirmVisible ? undefined : styles.fieldInputPasswordMasked)}
            aria-invalid={confirmPasswordError ? 'true' : 'false'}
            aria-describedby={confirmPasswordError ? 'profile-confirm-password-error' : undefined}
            {...confirmRest}
          />
          <button
            type="button"
            className={styles.passwordToggle}
            tabIndex={-1}
            aria-label={confirmVisible ? '비밀번호 숨기기' : '비밀번호 보기'}
            onClick={() => {
              setConfirmVisible((v) => !v);
            }}
          >
            {confirmVisible ? (
              <VisibilityOnIcon fill="#ABABAB" />
            ) : (
              <VisibilityOffIcon fill="#ABABAB" />
            )}
          </button>
        </div>
        {confirmPasswordError ? (
          <p id="profile-confirm-password-error" className={styles.fieldFieldError} role="alert">
            {confirmPasswordError}
          </p>
        ) : null}
      </fieldset>
    </>
  );
}
