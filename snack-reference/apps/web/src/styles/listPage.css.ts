import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import {
  LIST_PAGE_MIN_HEIGHT_DESKTOP,
  PAGE_MAX_WIDTH,
  PAGE_PADDING_DESKTOP,
  PAGE_PADDING_MOBILE,
  PAGE_PADDING_TABLET,
} from '@/styles/layout.constants';
import {
  DESKTOP_LIST_BODY_H,
  DESKTOP_ROW_H,
  LIST_TABLE_DESKTOP_FONT_SIZE,
  LIST_TABLE_DESKTOP_LINE_HEIGHT,
  LIST_TABLE_DESKTOP_PAD_X,
  LIST_TABLE_DESKTOP_PAD_X_COMPACT,
  LIST_TABLE_LABEL_H,
  LIST_TABLE_LABEL_RADIUS,
} from '@/styles/listPage.constants';
import { media, vars } from '@/styles/vars.css';

export const listPage = style({
  width: '100%',
  boxSizing: 'border-box',
  padding: PAGE_PADDING_MOBILE,
  fontFamily: pretendard,
  '@media': {
    [media.tablet]: { padding: PAGE_PADDING_TABLET },
    [media.desktop]: {
      width: '100%',
      maxWidth: PAGE_MAX_WIDTH,
      marginLeft: 'auto',
      marginRight: 'auto',
      padding: PAGE_PADDING_DESKTOP,
      minHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    },
  },
});

const listToolbarBase = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  marginBottom: 20,
} as const;

/** 주문 관리·내 주문·상품 등록: 태블릿 28 / 데스크톱 32 */
export const listToolbar = style({
  ...listToolbarBase,
  '@media': {
    [media.tablet]: { marginBottom: 28 },
    [media.desktop]: { marginBottom: 32 },
  },
});

/** 주문 내역: 태블릿 24 / 데스크톱 28 */
export const listToolbarCompact = style({
  ...listToolbarBase,
  '@media': {
    [media.tablet]: { marginBottom: 24 },
    [media.desktop]: { marginBottom: 28 },
  },
});

export const listPageTitle = style({
  margin: 0,
  fontSize: 20,
  fontWeight: 700,
  lineHeight: '26px',
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  '@media': {
    [media.tablet]: { fontSize: 24, lineHeight: '30px' },
    [media.desktop]: { fontSize: 26, lineHeight: '34px' },
  },
});

export const listSortSelect = style({
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 500,
  padding: '10px 36px 10px 14px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  color: vars.color.primary950,
  cursor: 'pointer',
  appearance: 'none',
  WebkitAppearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23555555' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 12px center',
  minWidth: 120,
});

export const listMain = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
});

/** 주문 관리·내 주문: 태블릿에서 카드 테두리 제거 */
export const listTableCardWithTabletClear = style({
  width: '100%',
  '@media': {
    [media.tablet]: {
      backgroundColor: 'transparent',
      border: 'none',
    },
    [media.desktop]: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
    },
  },
});

/** 주문 내역: 데스크톱 flex만 */
export const listTableCard = style({
  width: '100%',
  '@media': {
    [media.desktop]: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
    },
  },
});

export const listTable = style({
  width: '100%',
  borderCollapse: 'collapse',
  tableLayout: 'fixed',
});

export const listLabelTable = style([
  listTable,
  {
    '@media': {
      [media.desktop]: { height: LIST_TABLE_LABEL_H },
    },
  },
]);

export const listBodyTable = style([
  listTable,
  {
    '@media': {
      [media.desktop]: {
        minHeight: DESKTOP_LIST_BODY_H,
        flex: 1,
      },
    },
  },
]);

export const listLabelBarDesktop = style({
  display: 'none',
  '@media': {
    [media.desktop]: {
      display: 'block',
      height: LIST_TABLE_LABEL_H,
      backgroundColor: vars.color.white,
      borderRadius: LIST_TABLE_LABEL_RADIUS,
      overflow: 'hidden',
      boxSizing: 'border-box',
      border: `1px solid ${vars.color.line200}`,
    },
  },
});

const listThBase = {
  padding: '16px 12px',
  textAlign: 'left' as const,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary500,
  whiteSpace: 'nowrap' as const,
  border: 'none',
};

/** 데스크톱 셀 패딩 24px (주문 관리·내 주문) */
export const listTh = style({
  ...listThBase,
  '@media': {
    [media.desktop]: {
      height: LIST_TABLE_LABEL_H,
      padding: `0 ${String(LIST_TABLE_DESKTOP_PAD_X)}px`,
      fontSize: LIST_TABLE_DESKTOP_FONT_SIZE,
      lineHeight: LIST_TABLE_DESKTOP_LINE_HEIGHT,
    },
  },
});

/** 데스크톱 셀 패딩 20px (주문 내역) */
export const listThCompact = style({
  ...listThBase,
  '@media': {
    [media.desktop]: {
      height: LIST_TABLE_LABEL_H,
      padding: `0 ${String(LIST_TABLE_DESKTOP_PAD_X_COMPACT)}px`,
      fontSize: LIST_TABLE_DESKTOP_FONT_SIZE,
      lineHeight: LIST_TABLE_DESKTOP_LINE_HEIGHT,
    },
  },
});

export const listThRight = style([listTh, { textAlign: 'right' }]);
export const listThRightCompact = style([listThCompact, { textAlign: 'right' }]);
export const listThCenter = style([listTh, { textAlign: 'center' }]);
export const listThCenterCompact = style([listThCompact, { textAlign: 'center' }]);

const listTdBase = {
  padding: '18px 12px',
  verticalAlign: 'middle' as const,
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary950,
  border: 'none',
};

export const listTd = style({
  ...listTdBase,
  '@media': {
    [media.desktop]: {
      height: DESKTOP_ROW_H,
      padding: `0 ${String(LIST_TABLE_DESKTOP_PAD_X)}px`,
      fontSize: LIST_TABLE_DESKTOP_FONT_SIZE,
      lineHeight: LIST_TABLE_DESKTOP_LINE_HEIGHT,
      boxSizing: 'border-box',
    },
  },
});

export const listTdCompact = style({
  ...listTdBase,
  '@media': {
    [media.desktop]: {
      height: DESKTOP_ROW_H,
      padding: `0 ${String(LIST_TABLE_DESKTOP_PAD_X_COMPACT)}px`,
      fontSize: LIST_TABLE_DESKTOP_FONT_SIZE,
      lineHeight: LIST_TABLE_DESKTOP_LINE_HEIGHT,
      boxSizing: 'border-box',
    },
  },
});

export const listBodyRow = style({
  '@media': {
    [media.desktop]: { height: DESKTOP_ROW_H },
  },
});

export const listBodyRowDivider = style({
  borderBottom: `1px solid ${vars.color.primary200}`,
});

export const listBodyRowPlaceholder = style([
  listBodyRow,
  {
    pointerEvents: 'none',
    visibility: 'hidden',
    borderBottom: 'none',
  },
]);

