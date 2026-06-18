'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { CompanyMember } from '@/lib/api/companyUser.api';
import * as modal from './deleteMemberModal.css';

interface Props {
  open: boolean;
  member: CompanyMember | null;
  onClose: () => void;
  onConfirm: () => void;
  isSubmitting?: boolean;
}

export default function DeleteMemberModal({ open, member, onClose, onConfirm, isSubmitting }: Props) {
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

  if (!open || !member || typeof document === 'undefined') return null;

  const portal = (
    <>
      <div className={modal.modalBackdrop} role="presentation" onClick={onClose} />
      <div className={modal.deleteModalViewport}>
        <div className={modal.deleteModalCard} role="dialog" aria-modal="true" aria-labelledby="del-title">
          <div className={modal.deleteModalBody}>
            <div className={modal.deleteModalIconsRow} aria-hidden>
              <Image src="/ic_warning.svg" alt="" width={48} height={48} className={modal.deleteModalIconExclamation} />
              <Image src="/ic_delete_product.svg" alt="" width={48} height={48} className={modal.deleteModalIconProduct} />
            </div>
            <h2 id="del-title" className={modal.deleteModalTitle}>
              계정 탈퇴
            </h2>
            <p className={modal.deleteMsg}>
              {member.name}({member.email})님의 계정을 탈퇴시킬까요?
            </p>
          </div>
          <div className={modal.deleteModalFooter}>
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
              {isSubmitting ? '처리 중...' : '탈퇴시키기'}
            </button>
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(portal, document.body);
}
