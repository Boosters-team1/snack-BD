'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import AppButton from '@/components/ui/AppButton';
import type { CompanyMemberRole } from '@/lib/api/companyUser.api';
import * as modal from './inviteMemberModal.css';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; role: CompanyMemberRole }) => void;
  isSubmitting?: boolean;
}

const roleLabel: Record<CompanyMemberRole, string> = {
  ADMIN: '관리자',
  USER: '일반',
};

interface FormBodyProps {
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; role: CompanyMemberRole }) => void;
  isSubmitting?: boolean;
}

function InviteMemberModalBody({ onClose, onSubmit, isSubmitting }: FormBodyProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<CompanyMemberRole>('USER');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className={modal.modalBackdrop} role="presentation" onClick={onClose} />
      <div className={modal.inviteModalViewport}>
        <div className={modal.inviteModalCard} role="dialog" aria-modal="true" aria-labelledby="invite-title">
          <div className={modal.inviteModalScroll}>
            <h2 id="invite-title" className={modal.modalTitle}>
              회원 초대
            </h2>
            <div className={modal.modalField}>
              <label className={modal.modalLabel} htmlFor="invite-name">
                이름
              </label>
              <input
                id="invite-name"
                className={modal.modalInput}
                placeholder="이름을 입력해주세요"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
              />
            </div>
            <div className={modal.modalField}>
              <label className={modal.modalLabel} htmlFor="invite-email">
                이메일
              </label>
              <input
                id="invite-email"
                type="email"
                className={modal.modalInput}
                placeholder="이메일을 입력해주세요"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            </div>
            <div className={modal.modalField}>
              <span className={modal.modalLabel}>권한</span>
              <div className={modal.selectWrap}>
                <button
                  type="button"
                  className={modal.selectBtn}
                  onClick={() => {
                    setMenuOpen((v) => !v);
                  }}
                  aria-expanded={menuOpen}
                >
                  {roleLabel[role]}
                  <span aria-hidden>▾</span>
                </button>
                {menuOpen ? (
                  <div className={modal.selectMenu} role="listbox">
                    {(['ADMIN', 'USER'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        role="option"
                        className={modal.selectOption}
                        onClick={() => {
                          setRole(r);
                          setMenuOpen(false);
                        }}
                      >
                        {roleLabel[r]}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
          <div className={modal.modalFooterEqual}>
            <button type="button" className={modal.modalFooterCancelHalf} onClick={onClose}>
              취소
            </button>
            <div className={modal.modalFooterPrimaryHalf}>
              <AppButton
                nativeType="button"
                variant="primary"
                className={modal.modalFooterPrimaryBtnFill}
                label={isSubmitting ? '처리 중...' : '등록하기'}
                disabled={isSubmitting ? true : !name.trim() || !email.trim()}
                onClick={() => {
                  onSubmit({ name: name.trim(), email: email.trim(), role });
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function InviteMemberModal({ open, onClose, onSubmit, isSubmitting }: Props) {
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

  return createPortal(
    <InviteMemberModalBody
      key="invite"
      onClose={onClose}
      onSubmit={onSubmit}
      isSubmitting={isSubmitting}
    />,
    document.body,
  );
}
