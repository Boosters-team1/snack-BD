/** 데스크톱 테이블·목록 공통 (6행 고정 레이아웃) */
export const DESKTOP_PAGE_ROWS = 6;
export const TABLET_PAGE_ROWS = 3;

/** 목록 카드·모바일 3행 */
export const MOBILE_PAGE_ROWS = 3;

export const DESKTOP_ROW_H = 104;
export const TABLET_ROW_H = 104;
/** 상품 등록 내역 모바일 카드(시안) 최소 높이 */
export const MOBILE_CARD_H = 240;

export const DESKTOP_LIST_BODY_H = DESKTOP_ROW_H * DESKTOP_PAGE_ROWS;
/** 상품 등록 내역 태블릿·모바일 카드 리스트 본문 min-height */
export const TABLET_LIST_BODY_H = MOBILE_CARD_H * TABLET_PAGE_ROWS;
export const MOBILE_LIST_BODY_H = MOBILE_CARD_H * MOBILE_PAGE_ROWS;

/** 회원 관리 — 모바일·태블릿 6행 고정 목록 (높이는 `manageUsers.css.ts` px와 동기) */
export const MANAGE_USERS_PAGE_ROWS = 6;
export const MANAGE_USERS_MOBILE_ROW_H = 96;
export const MANAGE_USERS_TABLET_ROW_H = 96;
export const MANAGE_USERS_MOBILE_LIST_BODY_H =
  MANAGE_USERS_MOBILE_ROW_H * MANAGE_USERS_PAGE_ROWS;
export const MANAGE_USERS_TABLET_LIST_BODY_H =
  MANAGE_USERS_TABLET_ROW_H * MANAGE_USERS_PAGE_ROWS;

/** 데스크톱 테이블 헤더·셀 타이포 (주문·등록 목록 공통) */
export const LIST_TABLE_LABEL_H = 80;
export const LIST_TABLE_LABEL_RADIUS = 16;
export const LIST_TABLE_DESKTOP_FONT_SIZE = 20;
export const LIST_TABLE_DESKTOP_LINE_HEIGHT = '28px';

/** 상품 등록 내역: 태블릿 라벨 행 */
export const LIST_TABLE_TABLET_LABEL_H = 64;

/** 주문 내역: 데스크톱 th/td 좌우 패딩 */
export const LIST_TABLE_DESKTOP_PAD_X = 24;
export const LIST_TABLE_DESKTOP_PAD_X_COMPACT = 20;
