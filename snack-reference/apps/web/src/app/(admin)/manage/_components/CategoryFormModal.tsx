'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import AppButton from '@/components/ui/AppButton';
import type { AdminCategory } from '@/lib/api/categoryAdmin.api';
import * as modal from './categoryFormModal.css';

interface Props {
  open: boolean;
  mode: 'create-parent' | 'create-child' | 'edit';
  category: AdminCategory | null;
  parentCategory: AdminCategory | null;
  onClose: () => void;
  onSubmit: (name: string) => void;
  isSubmitting?: boolean;
}

interface FormBodyProps {
  mode: Props['mode'];
  category: AdminCategory | null;
  parentCategory: AdminCategory | null;
  onClose: () => void;
  onSubmit: (name: string) => void;
  isSubmitting?: boolean;
}

function CategoryFormModalBody({
  mode,
  category,
  parentCategory,
  onClose,
  onSubmit,
  isSubmitting,
}: FormBodyProps) {
  const [name, setName] = useState(() => (mode === 'edit' && category ? category.name : ''));

  const title =
    mode === 'create-parent'
      ? '대분류 추가'
      : mode === 'create-child'
        ? '소분류 추가'
        : '카테고리 수정';

  return (
    <>
      <div className={modal.modalBackdrop} role="presentation" onClick={onClose} />
      <div className={modal.modalCenter}>
        <div className={modal.inviteModalCard} role="dialog" aria-modal="true" aria-labelledby="cat-form-title">
          <h2 id="cat-form-title" className={modal.modalTitle}>
            {title}
          </h2>
          {mode === 'create-child' && parentCategory ? (
            <div className={modal.modalField}>
              <span className={modal.modalLabel}>대분류</span>
              <p className={modal.mutedBody}>{parentCategory.name}</p>
            </div>
          ) : null}
          <div className={modal.modalField}>
            <label className={modal.modalLabel} htmlFor="cat-name">
              카테고리명
            </label>
            <input
              id="cat-name"
              className={modal.modalInput}
              placeholder="카테고리명을 입력해주세요"
              maxLength={20}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
          </div>
          <div className={modal.modalFooter}>
            <button type="button" className={modal.btnCreamOutline} onClick={onClose}>
              취소
            </button>
            <AppButton
              nativeType="button"
              variant="primary"
              compact
              label={isSubmitting ? '저장 중...' : '저장'}
              disabled={isSubmitting ? true : name.trim().length === 0}
              onClick={() => {
                onSubmit(name.trim());
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default function CategoryFormModal({
  open,
  mode,
  category,
  parentCategory,
  onClose,
  onSubmit,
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

  if (!open || typeof document === 'undefined') return null;

  const formKey = `${mode}-${String(category?.id ?? 'new')}-${String(parentCategory?.id ?? 'none')}`;

  const portal = (
    <CategoryFormModalBody
      key={formKey}
      mode={mode}
      category={category}
      parentCategory={parentCategory}
      onClose={onClose}
      onSubmit={onSubmit}
      isSubmitting={isSubmitting}
    />
  );

  return createPortal(portal, document.body);
}
