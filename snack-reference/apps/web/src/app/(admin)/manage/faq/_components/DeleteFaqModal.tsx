'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { AdminFaqItem } from '@/lib/api/faqAdmin.api';
import * as btn from '../../_shared/manageButtons.css';
import * as modal from '../../_shared/manageModals.css';

interface Props {
  open: boolean;
  item: AdminFaqItem | null;
  onClose: () => void;
  onConfirm: () => void;
  isSubmitting?: boolean;
}

export default function DeleteFaqModal({ open, item, onClose, onConfirm, isSubmitting }: Props) {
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

  if (!open || !item || typeof document === 'undefined') return null;

  const portal = (
    <>
      <div className={modal.modalBackdrop} role="presentation" onClick={onClose} />
      <div className={modal.deleteModalViewport}>
        <div className={modal.deleteModalCard} role="dialog" aria-modal="true" aria-labelledby="faq-del-title">
          <div className={modal.deleteModalBody}>
            <div className={modal.deleteModalIconsRow} aria-hidden>
              <Image src="/ic_warning.svg" alt="" width={48} height={48} className={modal.deleteModalIconExclamation} />
              <Image src="/ic_delete_product.svg" alt="" width={48} height={48} className={modal.deleteModalIconProduct} />
            </div>
            <h2 id="faq-del-title" className={modal.deleteModalTitle}>
              FAQ 삭제
            </h2>
            <p className={modal.deleteMsg}>
              &quot;{item.question}&quot; 항목을 삭제할까요?
              <br />
              <br />
              삭제 후에는 복구할 수 없습니다.
            </p>
          </div>
          <div className={modal.deleteModalFooter}>
            <button type="button" className={btn.btnCreamOutline} onClick={onClose}>
              더 생각해볼게요
            </button>
            <button
              type="button"
              className={btn.btnOrangeBlock}
              disabled={isSubmitting}
              onClick={() => {
                onConfirm();
              }}
            >
              {isSubmitting ? '처리 중...' : '삭제하기'}
            </button>
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(portal, document.body);
}
