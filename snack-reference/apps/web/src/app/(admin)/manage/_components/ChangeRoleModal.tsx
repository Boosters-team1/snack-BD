'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import AppButton from '@/components/ui/AppButton';
import type { CompanyMember, CompanyMemberRole } from '@/lib/api/companyUser.api';
import * as modal from './changeRoleModal.css';

interface Props {
  open: boolean;
  member: CompanyMember | null;
  onClose: () => void;
  onSave: (userId: string, role: CompanyMemberRole) => void;
  isSubmitting?: boolean;
}

const roleLabel: Record<CompanyMemberRole, string> = {
  ADMIN: '관리자',
  USER: '일반',
};

interface FormBodyProps {
  member: CompanyMember;
  onClose: () => void;
  onSave: (userId: string, role: CompanyMemberRole) => void;
  isSubmitting?: boolean;
}

function ChangeRoleModalBody({ member, onClose, onSave, isSubmitting }: FormBodyProps) {
  const [role, setRole] = useState<CompanyMemberRole>(() => member.role);
  const [menuOpen, setMenuOpen] = useState(false);

  const portal = (
    <>
      <div className={modal.modalBackdrop} role="presentation" onClick={onClose} />
      <div className={modal.inviteModalViewport}>
        <div className={modal.inviteModalCard} role="dialog" aria-modal="true" aria-labelledby="role-title">
          <div className={modal.inviteModalScroll}>
            <h2 id="role-title" className={modal.modalTitle}>
              회원 권한 변경
            </h2>
            <div className={modal.modalField}>
              <label className={modal.modalLabel}>이름</label>
              <input className={modal.modalInput} readOnly value={member.name} />
            </div>
            <div className={modal.modalField}>
              <label className={modal.modalLabel}>이메일</label>
              <input className={modal.modalInput} readOnly value={member.email} />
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
                label={isSubmitting ? '저장 중...' : '저장'}
                disabled={isSubmitting ? true : role === member.role}
                onClick={() => {
                  onSave(member.id, role);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return portal;
}

export default function ChangeRoleModal({ open, member, onClose, onSave, isSubmitting }: Props) {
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

  return createPortal(
    <ChangeRoleModalBody
      key={member.id}
      member={member}
      onClose={onClose}
      onSave={onSave}
      isSubmitting={isSubmitting}
    />,
    document.body,
  );
}
