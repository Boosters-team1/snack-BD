'use client';

import { createPortal } from 'react-dom';
import type { SideMenuItem, SideMenuProps } from '@/types/sideMenu.types';
import { XIcon } from '@/components/icons/XIcon';
import * as styles from './sideMenu.css';

export default function SideMenu({
  items,
  isOpen,
  currentPath,
  onItemClick,
  onClose,
  className = '',
}: SideMenuProps) {
  if (!isOpen) return null;

  const isCurrentPage = (item: SideMenuItem) => {
    if (!currentPath || !item.href) return false;
    if (item.href === '/manage/users') {
      return currentPath.startsWith('/manage');
    }
    if (item.href === '/products') {
      return currentPath === '/products' || currentPath.startsWith('/products/');
    }
    if (item.href === '/board') {
      return currentPath === '/board' || currentPath.startsWith('/board/');
    }
    if (item.href === '/faq') {
      return currentPath === '/faq' || currentPath.startsWith('/faq/');
    }
    return currentPath === item.href;
  };

  const content = (
    <div className={styles.overlay}>
      <div className={styles.backdrop} onClick={onClose} aria-hidden />
      <div className={`${styles.panel} ${className}`}>
        <XIcon className={styles.closeBtn} onClick={onClose} />
        <div className={styles.list}>
          {items.map((item) => {
            const active = isCurrentPage(item);
            return (
              <div
                key={item.id}
                className={`${styles.item} ${item.className ?? ''}`}
                onClick={() => {
                  onItemClick?.(item);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onItemClick?.(item);
                  }
                }}
              >
                <div className={`${styles.itemLabel} ${active ? styles.itemLabelActive : styles.itemLabelNormal}`}>
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }

  return content;
}
