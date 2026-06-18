'use client';

import { useMemo } from 'react';
import clsx from 'clsx';
import { useMatchMedia } from '@/hooks/useMatchMedia';
import { matchMediaQuery } from '@/styles/breakpoints';
import { getPaginationPages } from '@/lib/utils/paginationPages';
import * as styles from './paginationBar.css';

export type PaginationMode = 'ellipsis' | 'all';

export type PaginationSize = 'default' | 'large';

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  mode?: PaginationMode;
  /** 관리 탭: flex 영역 하단에 붙임 (marginTop auto) */
  stickToBottom?: boolean;
  /** 관리 탭: 데스크톱 44px 버튼 */
  size?: PaginationSize;
  ariaLabel?: string;
  /** 장바구니 등 페이지별 nav 여백 — `paginationBar.css`의 navCart 등 */
  className?: string;
}

export default function PaginationBar({
  currentPage,
  totalPages,
  onPageChange,
  mode = 'ellipsis',
  stickToBottom = false,
  size = 'default',
  ariaLabel = '페이지',
  className,
}: Props) {
  const isDesktop = useMatchMedia(matchMediaQuery.desktop);

  const items = useMemo(() => {
    if (mode === 'all') {
      return Array.from({ length: totalPages }, (_, i) => i + 1) as (number | 'ellipsis')[];
    }
    return getPaginationPages(currentPage, totalPages, {
      edgeCount: isDesktop ? 5 : 3,
    });
  }, [currentPage, totalPages, mode, isDesktop]);

  if (totalPages <= 1) return null;

  const isLarge = size === 'large';
  const btnClass = isLarge ? styles.btnLarge : styles.btn;
  const arrowBtnClass = isLarge ? styles.arrowBtnLarge : styles.arrowBtn;

  return (
    <nav
      className={clsx(
        styles.nav,
        stickToBottom ? styles.navStickBottom : undefined,
        className,
      )}
      aria-label={ariaLabel}
    >
      <button
        type="button"
        className={arrowBtnClass}
        disabled={currentPage <= 1}
        aria-label="이전 페이지"
        onClick={() => {
          onPageChange(Math.max(1, currentPage - 1));
        }}
      >
        ‹
      </button>
      {items.map((p, idx) =>
        p === 'ellipsis' ? (
          <span key={`ellipsis-${String(idx)}`} className={styles.ellipsis} aria-hidden>
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className={clsx(btnClass, p === currentPage ? styles.btnActive : undefined)}
            onClick={() => {
              onPageChange(p);
            }}
            aria-current={p === currentPage ? 'page' : undefined}
          >
            {String(p)}
          </button>
        ),
      )}
      <button
        type="button"
        className={arrowBtnClass}
        disabled={currentPage >= totalPages}
        aria-label="다음 페이지"
        onClick={() => {
          onPageChange(Math.min(totalPages, currentPage + 1));
        }}
      >
        ›
      </button>
    </nav>
  );
}
