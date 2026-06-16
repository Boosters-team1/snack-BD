'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useQuery } from '@tanstack/react-query';
import { getCategoryTree } from '@/lib/api/product.api';
import type { CartLine } from '@/types/cart.types';
import { objectContain } from '@/styles/image.css';
import { formatCategoryLabel } from '@/lib/utils/formatCategoryLabel';
import { formatPrice } from '@/lib/utils/formatPrice';
import * as styles from './cartPurchaseRequestModal.css';

const DELIVERY_FEE = 3000;

interface Props {
  open: boolean;
  requesterName: string;
  items: CartLine[];
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (requestMessage: string) => void;
}

interface FormBodyProps {
  requesterName: string;
  items: CartLine[];
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (requestMessage: string) => void;
}

function CartPurchaseRequestModalBody({
  requesterName,
  items,
  isSubmitting,
  onClose,
  onSubmit,
}: FormBodyProps) {
  const [requestMessage, setRequestMessage] = useState('');

  const { data: categoryTree } = useQuery({
    queryKey: ['categoryTree'],
    queryFn: getCategoryTree,
    staleTime: 5 * 60 * 1000,
  });

  const productsTotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items],
  );

  const orderTotal = productsTotal + (items.length > 0 ? DELIVERY_FEE : 0);

  return (
    <div className={styles.overlay} role="presentation">
      <div className={styles.backdrop} onClick={onClose} aria-hidden />
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-purchase-modal-title"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className={styles.card}>
          <header className={styles.header}>
            <h2 id="cart-purchase-modal-title" className={styles.title}>
              구매 요청
            </h2>
          </header>

          <div className={styles.body}>
            <p className={styles.fieldLabel}>요청인</p>
            <input
              type="text"
              className={styles.requesterInput}
              value={requesterName}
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
                {items.map((item) => {
                  const categoryLabel = formatCategoryLabel(
                    categoryTree,
                    item.product.categoryId,
                  );
                  return (
                    <article key={item.id} className={styles.itemRow}>
                      <div className={styles.itemTop}>
                        <div className={styles.itemLeft}>
                          <div className={styles.itemThumb}>
                            <Image
                              src={item.product.imageUrl}
                              alt=""
                              fill
                              sizes="40px"
                              unoptimized
                              className={objectContain}
                            />
                          </div>
                          <div className={styles.itemInfo}>
                            {categoryLabel ? (
                              <p className={styles.itemCategory}>{categoryLabel}</p>
                            ) : null}
                            <p className={styles.itemName}>{item.product.name}</p>
                          </div>
                        </div>
                        <p className={styles.itemUnitPrice}>{formatPrice(item.product.price)}원</p>
                      </div>
                      <div className={styles.itemBottom}>
                        <p className={styles.itemQty}>수량: {item.quantity}개</p>
                        <p className={styles.itemSubtotal}>
                          {formatPrice(item.product.price * item.quantity)}원
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className={styles.summaryHighlight}>
                <span className={styles.summaryHighlightLabel}>총 {items.length}건</span>
                <span className={styles.summaryHighlightValue}>{formatPrice(orderTotal)}원</span>
              </div>
            </div>

            <p className={styles.fieldLabel}>요청 메시지</p>
            <textarea
              className={styles.textarea}
              placeholder="요청 메시지를 입력해주세요."
              value={requestMessage}
              onChange={(e) => {
                setRequestMessage(e.target.value);
              }}
            />
          </div>

          <footer className={styles.footer}>
            <button type="button" className={styles.btnCancel} onClick={onClose} disabled={isSubmitting}>
              취소
            </button>
            <button
              type="button"
              className={styles.btnConfirm}
              disabled={isSubmitting ? true : items.length === 0}
              onClick={() => {
                onSubmit(requestMessage);
              }}
            >
              {isSubmitting ? '요청 중...' : '구매 요청하기'}
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default function CartPurchaseRequestModal({
  open,
  requesterName,
  items,
  isSubmitting,
  onClose,
  onSubmit,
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

  const formKey = items.map((item) => item.id).join(',');

  return createPortal(
    <CartPurchaseRequestModalBody
      key={formKey}
      requesterName={requesterName}
      items={items}
      isSubmitting={isSubmitting}
      onClose={onClose}
      onSubmit={onSubmit}
    />,
    document.body,
  );
}
