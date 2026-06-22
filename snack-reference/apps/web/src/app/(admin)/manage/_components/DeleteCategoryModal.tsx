'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { AdminCategory } from '@/lib/api/categoryAdmin.api';
import * as modal from './deleteCategoryModal.css';

interface Props {
  open: boolean;
  category: AdminCategory | null;
  blockReason?: string | null;
  onClose: () => void;
  onConfirm: () => void;
  isSubmitting?: boolean;
}

export default function DeleteCategoryModal({
  open,
  category,
  blockReason = null,
  onClose,
  onConfirm,
  isSubmitting,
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

  if (!open || !category || typeof document === 'undefined') return null;

  const isParent = category.parentId === null;
  const cannotDelete = blockReason !== null;

  const portal = (
    <>
      <div className={modal.modalBackdrop} role="presentation" onClick={onClose} />
      <div className={modal.deleteModalViewport}>
        <div className={modal.deleteModalCard} role="dialog" aria-modal="true" aria-labelledby="cat-del-title">
          <div className={modal.deleteModalBody}>
            <div className={modal.deleteModalIconsRow} aria-hidden>
              <Image src="/ic_warning.svg" alt="" width={48} height={48} className={modal.deleteModalIconExclamation} />
              <Image src="/ic_delete_product.svg" alt="" width={48} height={48} className={modal.deleteModalIconProduct} />
            </div>
            <h2 id="cat-del-title" className={modal.deleteModalTitle}>
              {cannotDelete ? '카테고리를 삭제할 수 없어요' : '카테고리 삭제'}
            </h2>
            <p className={modal.deleteMsg}>
              {cannotDelete ? (
                <>
                  {isParent ? '대분류' : '소분류'} &quot;{category.name}&quot;은(는) 삭제할 수 없습니다.
                  <br />
                  <br />
                  {blockReason}
                </>
              ) : (
                <>
                  {isParent ? '대분류' : '소분류'} &quot;{category.name}&quot;을(를) 삭제할까요?
                  {isParent ? (
                    <>
                      <br />
                      <span className={modal.mutedBody}>
                        대분류는 하위 소분류·등록 상품이 없을 때만 삭제할 수 있습니다.
                      </span>
                    </>
                  ) : null}
                </>
              )}
            </p>
          </div>
          <div className={modal.deleteModalFooter}>
            {cannotDelete ? (
              <button type="button" className={modal.btnOrangeBlock} onClick={onClose}>
                확인
              </button>
            ) : (
              <>
                <button type="button" className={modal.btnCreamOutline} onClick={onClose}>
                  더 생각해볼게요
                </button>
                <button
                  type="button"
                  className={modal.btnOrangeBlock}
                  disabled={isSubmitting}
                  onClick={() => {
                    onConfirm();
                  }}
                >
                  {isSubmitting ? '처리 중...' : '삭제하기'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(portal, document.body);
}
