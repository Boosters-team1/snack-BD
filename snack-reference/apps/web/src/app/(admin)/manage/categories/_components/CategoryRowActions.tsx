'use client';

import type { AdminCategory } from '@/lib/api/categoryAdmin.api';
import * as btn from '../../_shared/manageButtons.css';
import * as styles from './categoryRow.css';

interface Props {
  category: AdminCategory;
  onEdit: (c: AdminCategory) => void;
  onDelete: (c: AdminCategory) => void;
  onAddChild: (c: AdminCategory) => void;
}

export default function CategoryRowActions({ category, onEdit, onDelete, onAddChild }: Props) {
  const isParent = category.parentId === null;
  return (
    <div className={styles.rowActions}>
      {isParent ? (
        <button
          type="button"
          className={btn.btnGray}
          onClick={() => {
            onAddChild(category);
          }}
        >
          소분류 추가
        </button>
      ) : null}
      <button
        type="button"
        className={btn.btnOrange}
        onClick={() => {
          onEdit(category);
        }}
      >
        수정
      </button>
      <button
        type="button"
        className={btn.btnGray}
        onClick={() => {
          onDelete(category);
        }}
      >
        삭제
      </button>
    </div>
  );
}
