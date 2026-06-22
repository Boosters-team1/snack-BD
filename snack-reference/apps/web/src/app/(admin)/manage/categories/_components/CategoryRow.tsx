'use client';

import clsx from 'clsx';
import type { AdminCategory } from '@/lib/api/categoryAdmin.api';
import CategoryRowActions from './CategoryRowActions';
import * as styles from './categoryRow.css';

interface Props {
  category: AdminCategory;
  onEdit: (c: AdminCategory) => void;
  onDelete: (c: AdminCategory) => void;
  onAddChild: (c: AdminCategory) => void;
}

export default function CategoryRow({ category, onEdit, onDelete, onAddChild }: Props) {
  const isParent = category.parentId === null;
  const nameClass = clsx(styles.nameCell, isParent ? undefined : styles.nameCellChild);
  const badgeClass = clsx(styles.typeBadge, isParent ? styles.typeBadgeParent : undefined);

  return (
    <>
      <div className={styles.rowMobile}>
        <div className={styles.rowMobileTop}>
          <div className={styles.colMin}>
            <span className={badgeClass}>{isParent ? '대분류' : '소분류'}</span>
            <div className={nameClass}>{category.name}</div>
            <div className={styles.mobileMeta}>
              <span>상품 {category.productCount}</span>
              {isParent ? <span>하위 {category.childCount}</span> : null}
            </div>
          </div>
          <CategoryRowActions
            category={category}
            onEdit={onEdit}
            onDelete={onDelete}
            onAddChild={onAddChild}
          />
        </div>
      </div>

      <div className={styles.rowDesktop} role="row">
        <div>
          <span className={badgeClass}>{isParent ? '대분류' : '소분류'}</span>
        </div>
        <div className={nameClass}>{category.name}</div>
        <div className={styles.countCell}>{category.productCount}</div>
        <div className={styles.countCell}>{isParent ? category.childCount : '-'}</div>
        <CategoryRowActions
          category={category}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddChild={onAddChild}
        />
      </div>
    </>
  );
}
