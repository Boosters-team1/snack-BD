'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import * as styles from './productRegistration.css';

interface ProductDeleteConfirmModalProps {
  open: boolean;
  productName: string;
  onCancel: () => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

export default function ProductDeleteConfirmModal({
  open,
  productName,
  onCancel,
  onConfirm,
  isDeleting,
}: ProductDeleteConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <>
      <div className={styles.backdrop} role="presentation" onClick={onCancel} />
      <div className={styles.dialogShell}>
        <div
          className={styles.confirmDialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-delete-title"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <div className={styles.confirmIllustrations}>
            <Image
              src="/ic_warning.svg"
              alt=""
              width={67}
              height={72}
              className={styles.confirmImgMark}
              unoptimized
            />
            <Image
              src="/ic_delete_product.svg"
              alt=""
              width={223}
              height={113}
              className={styles.confirmImgDelete}
              unoptimized
            />
          </div>
          <h2 id="product-delete-title" className={styles.confirmTitle}>
            상품 삭제
          </h2>
          <div className={styles.confirmBodyLines}>
            <p className={styles.confirmBodyLine}>
              <strong>{productName}</strong> 상품을 삭제할까요?
            </p>
            <p className={styles.confirmBodyLine}>상품 삭제 후에는 복구할 수 없습니다.</p>
          </div>
          <div className={styles.confirmActions}>
            <button type="button" className={styles.cancelBtn} disabled={isDeleting} onClick={onCancel}>
              더 생각해볼께요
            </button>
            <button type="button" className={styles.submitBtn} disabled={isDeleting} onClick={onConfirm}>
              {isDeleting ? '삭제 중...' : '삭제할래요'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
