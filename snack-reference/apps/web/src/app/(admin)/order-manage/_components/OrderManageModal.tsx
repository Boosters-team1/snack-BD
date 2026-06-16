'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { formatPrice } from '@/lib/utils/formatPrice';
import type { PendingOrderDetail } from '@/types/orderManage.types';
import { objectContain } from '@/styles/image.css';
import * as styles from './orderManageModal.css';

export type OrderManageModalMode = 'approve' | 'reject';

interface Props {
  open: boolean;
  type: OrderManageModalMode;
  order: PendingOrderDetail | null;
  isLoading?: boolean;
  loadError?: string | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onConfirm: (adminMessage: string) => void;
}

interface ContentProps {
  type: OrderManageModalMode;
  order: PendingOrderDetail | null;
  isLoading?: boolean;
  loadError?: string | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onConfirm: (adminMessage: string) => void;
}

function OrderManageModalContent({
  type,
  order,
  isLoading,
  loadError,
  isSubmitting,
  onClose,
  onConfirm,
}: ContentProps) {
  const [adminMessage, setAdminMessage] = useState('');
  const isApprove = type === 'approve';

  const orderTotal = useMemo(() => {
    if (!order) return 0;
    return order.productsPriceTotal + order.deliveryFee;
  }, [order]);

  const remainingBudget = useMemo(() => {
    if (!order) return 0;
    return order.budget.currentMonthBudget - order.budget.currentMonthExpense - orderTotal;
  }, [order, orderTotal]);

  const title = isApprove ? '구매 요청 승인' : '구매 요청 반려';
  const messageLabel = isApprove ? '승인 메시지' : '반려 메시지';
  const messagePlaceholder = isApprove
    ? '승인 메시지를 입력해주세요.'
    : '반려 메시지를 입력해주세요.';
  const confirmLabel = isApprove ? '승인하기' : '반려하기';
  const itemCount = order?.receipts.length ?? 0;

  return (
    <div className={styles.overlay} role="presentation">
      <div className={styles.backdrop} onClick={onClose} aria-hidden />
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-manage-modal-title"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className={styles.card}>
          <header className={styles.header}>
            <h2 id="order-manage-modal-title" className={styles.title}>
              {title}
            </h2>
          </header>

          {isLoading ? (
            <p className={styles.stateMessage}>불러오는 중...</p>
          ) : loadError ? (
            <div className={styles.stateBlock}>
              <p className={styles.stateMessage} role="alert">
                {loadError}
              </p>
              <footer className={styles.footer}>
                <button type="button" className={styles.btnCancel} onClick={onClose}>
                  닫기
                </button>
              </footer>
            </div>
          ) : order ? (
            <>
              <div className={styles.body}>
                <p className={styles.fieldLabel}>요청인</p>
                <input
                  type="text"
                  className={styles.requesterInput}
                  value={order.requester}
                  readOnly
                  aria-readonly
                />

                <div className={styles.itemsHeader}>
                  <p className={styles.fieldLabel} style={{ margin: 0 }}>
                    요청 품목
                  </p>
                </div>

                <div className={styles.itemsBox}>
                  <div className={styles.itemsScroll}>
                    {order.receipts.map((product) => (
                      <article key={product.id} className={styles.itemRow}>
                        <div className={styles.itemLeft}>
                          <div className={styles.itemThumb}>
                            <Image
                              src={product.imageUrl}
                              alt=""
                              fill
                              sizes="40px"
                              unoptimized
                              className={objectContain}
                            />
                          </div>
                          <div className={styles.itemInfo}>
                            <p className={styles.itemName}>{product.productName}</p>
                            <p className={styles.itemPrice}>{formatPrice(product.price)}원</p>
                          </div>
                        </div>
                        <div>
                          <p className={styles.itemQty}>수량: {product.quantity}개</p>
                          <p className={styles.itemSubtotal}>
                            {formatPrice(product.price * product.quantity)}원
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>

                  <div className={styles.summaryHighlight}>
                    <span className={styles.summaryHighlightLabel}>총 {itemCount}건</span>
                    <span className={styles.summaryHighlightValue}>{formatPrice(orderTotal)}원</span>
                  </div>
                </div>

                <div className={styles.budgetRow}>
                  <span className={styles.summaryTotalLabel}>남은 예산 금액</span>
                  <span
                    className={
                      remainingBudget < 0 ? styles.budgetValueError : styles.budgetValue
                    }
                  >
                    {formatPrice(remainingBudget)}원
                  </span>
                </div>

                <p className={styles.fieldLabel}>{messageLabel}</p>
                <textarea
                  className={styles.textarea}
                  placeholder={messagePlaceholder}
                  value={adminMessage}
                  onChange={(e) => {
                    setAdminMessage(e.target.value);
                  }}
                />
              </div>

              <footer className={styles.footer}>
                <button type="button" className={styles.btnCancel} onClick={onClose}>
                  취소
                </button>
                <button
                  type="button"
                  className={styles.btnConfirm}
                  disabled={isSubmitting ? true : isApprove && remainingBudget < 0}
                  onClick={() => {
                    onConfirm(adminMessage);
                  }}
                >
                  {isSubmitting ? '처리 중...' : confirmLabel}
                </button>
              </footer>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function OrderManageModal({
  open,
  type,
  order,
  isLoading,
  loadError,
  isSubmitting,
  onClose,
  onConfirm,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    globalThis.addEventListener('keydown', onKey);
    return () => {
      globalThis.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const contentKey = `${type}-${order?.id ?? (isLoading ? 'loading' : 'empty')}`;

  return createPortal(
    <OrderManageModalContent
      key={contentKey}
      type={type}
      order={order}
      isLoading={isLoading}
      loadError={loadError}
      isSubmitting={isSubmitting}
      onClose={onClose}
      onConfirm={onConfirm}
    />,
    document.body,
  );
}
