'use client';

import { useEffect, useRef, useState } from 'react';
import * as styles from './productDetail.css';

interface ProductDetailActionsMenuProps {
  onEdit: () => void;
  onDelete: () => void;
}

export default function ProductDetailActionsMenu({ onEdit, onDelete }: ProductDetailActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocMouseDown = (e: MouseEvent) => {
      const el = wrapRef.current;
      if (el && !el.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className={styles.actionsMenuWrap}>
      <button
        type="button"
        className={styles.kebabBtn}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="상품 메뉴"
        onClick={() => {
          setOpen((v) => !v);
        }}
      >
        <span className={styles.kebabIcon} aria-hidden>
          <span className={styles.kebabDot} />
          <span className={styles.kebabDot} />
          <span className={styles.kebabDot} />
        </span>
      </button>
      {open ? (
        <div className={styles.actionsDropdown} role="menu">
          <button
            type="button"
            className={styles.actionsMenuItem}
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onEdit();
            }}
          >
            수정
          </button>
          <button
            type="button"
            className={`${styles.actionsMenuItem} ${styles.actionsMenuItemDanger}`}
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
          >
            삭제
          </button>
        </div>
      ) : null}
    </div>
  );
}
