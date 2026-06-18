'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import * as styles from './cartDeleteConfirmModal.css';

interface Props {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  confirmLoadingLabel?: string;
  isSubmitting?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function CartDeleteConfirmModal({
  open,
  title,
  message,
  confirmLabel = '삭제',
  confirmLoadingLabel,
  isSubmitting,
  onClose,
  onConfirm,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) onClose();
    };
    globalThis.addEventListener('keydown', onKey);
    return () => {
      globalThis.removeEventListener('keydown', onKey);
    };
  }, [open, isSubmitting, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div className={styles.overlay} role="presentation">
      <div className={styles.backdrop} onClick={isSubmitting ? undefined : onClose} aria-hidden />
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-delete-confirm-title"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className={styles.card}>
          <header className={styles.header}>
            <h2 id="cart-delete-confirm-title" className={styles.title}>
              {title}
            </h2>
          </header>
          <div className={styles.body}>
            <p className={styles.message}>{message}</p>
          </div>
          <footer className={styles.footer}>
            <button type="button" className={styles.btnCancel} onClick={onClose} disabled={isSubmitting}>
              취소
            </button>
            <button
              type="button"
              className={styles.btnDanger}
              disabled={isSubmitting}
              onClick={() => {
                onConfirm();
              }}
            >
              {isSubmitting ? (confirmLoadingLabel ?? '처리 중…') : confirmLabel}
            </button>
          </footer>
        </div>
      </div>
    </div>,
    document.body,
  );
}
