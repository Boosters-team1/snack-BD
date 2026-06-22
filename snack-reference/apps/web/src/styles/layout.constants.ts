/** GNB `appGnb.css.ts` 데스크톱 높이와 동기 */
export const GNB_HEIGHT_DESKTOP = 88;

export const PAGE_MAX_WIDTH = 1920;

/** 목록·관리 테이블 페이지(1080 시안) — 상품 목록 1734 모델과 별도 */
export const LIST_PAGE_VIEWPORT_H = 1080;
export const LIST_PAGE_MIN_HEIGHT_DESKTOP = `calc(${String(LIST_PAGE_VIEWPORT_H)}px - ${String(GNB_HEIGHT_DESKTOP)}px)`;

export const PAGE_PADDING_MOBILE = '20px 16px 48px';
export const PAGE_PADDING_TABLET = '28px 24px 56px';
export const PAGE_PADDING_DESKTOP = '40px 120px 48px';
