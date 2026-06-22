import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

export { categoryTableHeader as tableHeader, tableHeaderNote } from '../_shared/manageTableHeader.css';

/** 목록 스크롤 — 카테고리 관리 화면만 */
const categoriesTableScroll = {
  overflowY: 'auto' as const,
  overflowX: 'hidden' as const,
  WebkitOverflowScrolling: 'touch' as const,
  scrollbarWidth: 'thin' as const,
  scrollbarColor: `${vars.color.primary300} ${vars.color.background500}`,
  selectors: {
    '&::-webkit-scrollbar': {
      width: 8,
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: vars.color.primary300,
      borderRadius: 4,
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: vars.color.background500,
    },
  },
};

/** 고정 본문(992px) 안에서 제목 아래 목록 영역 사용 */
export const categoriesManagePage = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

/** 테이블 헤더 + 스크롤 목록 */
export const categoriesContentGrow = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

export const categoriesTableHeaderBar = style({
  flexShrink: 0,
});

/** 헤더 아래 ~ 하단(약간 여백)까지 스크롤 */
export const categoriesTableBody = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  marginTop: 16,
  paddingBottom: 16,
  boxSizing: 'border-box',
  ...categoriesTableScroll,
  '@media': {
    [media.tablet]: {
      marginTop: 0,
      paddingBottom: 20,
    },
    [media.desktop]: {
      paddingBottom: 24,
    },
  },
});

export const filterSelect = style({
  flex: 1,
  minWidth: 0,
  border: 'none',
  outline: 'none',
  background: 'transparent',
  fontSize: 15,
  lineHeight: '20px',
  color: vars.color.primary950,
  fontFamily: 'inherit',
  cursor: 'pointer',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23666' d='M1 1l5 5 5-5'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 4px center',
  paddingRight: 24,
  '@media': {
    [media.desktop]: {
      fontSize: 17,
      lineHeight: '26px',
    },
  },
});
