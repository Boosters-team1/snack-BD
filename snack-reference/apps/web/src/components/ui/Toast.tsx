'use client';

import * as styles from './toast.css';

type ToastVariant = 'error' | 'success';

interface Props {
  text: string;
  variant?: ToastVariant;
  isVisible?: boolean;
}

export default function Toast({ text, variant = 'error', isVisible }: Props) {
  return (
    <div role="alert" className={`${styles.root} ${isVisible ? styles.visible : styles.hidden}`} data-variant={variant}>
      {text}
    </div>
  );
}
