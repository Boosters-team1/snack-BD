'use client';

import { useEffect, useMemo, useState } from 'react';
import { matchMediaQuery } from '@/styles/breakpoints';
import { useMatchMedia } from '@/hooks/useMatchMedia';

/** 모바일·태블릿 동일 limit, 데스크톱만 분리 (주문·등록·내역 목록) */
export interface CompactDesktopPageSizeConfig {
  compactPageSize: number;
  desktopPageSize: number;
}

/** 미디어별 limit가 모두 다른 목록 (게시판 등) */
export interface ResponsivePageSizeConfig {
  mobilePageSize: number;
  tabletPageSize: number;
  desktopPageSize: number;
}

export type ListPageSizeConfig = CompactDesktopPageSizeConfig | ResponsivePageSizeConfig;

function isThreeTierPageSizes(
  pageSizes: ListPageSizeConfig,
): pageSizes is ResponsivePageSizeConfig {
  return 'mobilePageSize' in pageSizes;
}

export function usePaginatedListControls(
  pageSizes: ListPageSizeConfig,
  resetDeps: readonly unknown[] = [],
) {
  const isDesktop = useMatchMedia(matchMediaQuery.desktop);
  const isMobile = useMatchMedia(matchMediaQuery.mobile);
  const [page, setPage] = useState(1);

  const pageSize = isThreeTierPageSizes(pageSizes)
    ? isMobile
      ? pageSizes.mobilePageSize
      : isDesktop
        ? pageSizes.desktopPageSize
        : pageSizes.tabletPageSize
    : isDesktop
      ? pageSizes.desktopPageSize
      : pageSizes.compactPageSize;

  const resetKey = useMemo(
    () => `${String(pageSize)}|${resetDeps.map(String).join('|')}`,
    [pageSize, resetDeps],
  );
  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  if (prevResetKey !== resetKey) {
    setPrevResetKey(resetKey);
    setPage(1);
  }

  return {
    page,
    setPage,
    pageSize,
  };
}

export function useSafeListPage(
  page: number,
  totalPages: number | undefined,
  setPage: (value: number) => void,
) {
  const boundedTotal = totalPages == null ? null : Math.max(1, totalPages);
  const safePage = boundedTotal == null ? page : Math.min(page, boundedTotal);

  useEffect(() => {
    if (boundedTotal == null) return;
    if (page > boundedTotal) {
      setPage(boundedTotal);
    }
  }, [page, boundedTotal, setPage]);

  return safePage;
}
