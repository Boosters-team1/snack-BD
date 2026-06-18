'use client';

import * as styles from './profile.css';

interface ProfileSubmitButtonProps {
  isFormValid: boolean;
  isSubmitting: boolean;
  onSubmit: () => void;
}

export default function ProfileSubmitButton({ isFormValid, isSubmitting, onSubmit }: ProfileSubmitButtonProps) {
  return (
    <button
      type="button"
      className={styles.submitButton}
      disabled={!isFormValid || isSubmitting}
      onClick={onSubmit}
    >
      {isSubmitting ? '변경 중...' : '변경하기'}
    </button>
  );
}
