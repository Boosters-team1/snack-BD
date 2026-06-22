import {
  DESKTOP_PAGE_ROWS,
  MOBILE_PAGE_ROWS,
  TABLET_PAGE_ROWS,
} from '@/styles/listLayout.constants';

/** API limit — 상품 등록·주문 내역 */
export const DESKTOP_PAGE_SIZE = DESKTOP_PAGE_ROWS;
export const TABLET_PAGE_SIZE = TABLET_PAGE_ROWS;
export const MOBILE_PAGE_SIZE = MOBILE_PAGE_ROWS;

/** 주문·등록·내역 목록 — compact(모바일+태블릿) / desktop */
export const COMPACT_DESKTOP_LIST_SIZES = {
  compactPageSize: MOBILE_PAGE_SIZE,
  desktopPageSize: DESKTOP_PAGE_SIZE,
} as const;

/** @deprecated `COMPACT_DESKTOP_LIST_SIZES` 사용 */
export const LIST_PAGE_SIZES = {
  mobilePageSize: MOBILE_PAGE_SIZE,
  tabletPageSize: TABLET_PAGE_SIZE,
  desktopPageSize: DESKTOP_PAGE_SIZE,
} as const;
