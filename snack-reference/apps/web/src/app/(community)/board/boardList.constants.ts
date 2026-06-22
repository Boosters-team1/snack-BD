/** 자유게시판 목록 — 페이지당 글 수(미디어별) */
export const BOARD_MOBILE_PAGE_SIZE = 5;
export const BOARD_TABLET_PAGE_SIZE = 7;
export const BOARD_DESKTOP_PAGE_SIZE = 8;

export const BOARD_PAGE_SIZES = {
  mobilePageSize: BOARD_MOBILE_PAGE_SIZE,
  tabletPageSize: BOARD_TABLET_PAGE_SIZE,
  desktopPageSize: BOARD_DESKTOP_PAGE_SIZE,
} as const;

/** 행·목록 높이 — `board.css` `postList` / `postRow`와 동기 */
export const BOARD_LIST_ROW_H_MOBILE = 110;
export const BOARD_LIST_ROW_H_TABLET = 98;
export const BOARD_LIST_ROW_H_DESKTOP = 72;

export const BOARD_LIST_BODY_H_MOBILE =
  BOARD_LIST_ROW_H_MOBILE * BOARD_MOBILE_PAGE_SIZE;
export const BOARD_LIST_BODY_H_TABLET =
  BOARD_LIST_ROW_H_TABLET * BOARD_TABLET_PAGE_SIZE;
export const BOARD_LIST_BODY_H_DESKTOP =
  BOARD_LIST_ROW_H_DESKTOP * BOARD_DESKTOP_PAGE_SIZE;
