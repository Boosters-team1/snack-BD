import { style } from '@vanilla-extract/css';
import {
  DESKTOP_LIST_BODY_H,
  DESKTOP_ROW_H,
  LIST_TABLE_DESKTOP_FONT_SIZE,
  LIST_TABLE_LABEL_H,
  LIST_TABLE_LABEL_RADIUS,
  LIST_TABLE_TABLET_LABEL_H,
  TABLET_LIST_BODY_H,
  TABLET_ROW_H,
} from '@/styles/listPage.constants';
import {
  
  listTable,
  listTableCardWithTabletClear,
} from '@/styles/listPage.css';
import { tabletOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';



const lineDivider = `2px solid ${vars.color.line200}`;
const desktopLabelH = LIST_TABLE_LABEL_H;
const desktopLabelRadius = LIST_TABLE_LABEL_RADIUS;
const desktopFontSize = LIST_TABLE_DESKTOP_FONT_SIZE;
const desktopLineHeight = 28;
const tabletLabelH = LIST_TABLE_TABLET_LABEL_H;

/** 모바일 카드 테두리 + 태블릿 clear — `listTableCardWithTabletClear` 확장 */
export const tableCard = style([
  listTableCardWithTabletClear,
  {
    backgroundColor: vars.color.white,
    borderRadius: 12,
    border: lineDivider,
    overflow: 'hidden',
    boxSizing: 'border-box',
    '@media': {
      [media.tablet]: {
        backgroundColor: 'transparent',
        border: 'none',
        borderRadius: 0,
        overflow: 'visible',
      },
    },
  },
]);

export const table = listTable;

export const labelTable = style([
  table,
  {
    '@media': {
      [media.tablet]: {
        height: tabletLabelH,
      },
      [media.desktop]: {
        height: desktopLabelH,
      },
    },
  },
]);

export const bodyTable = style([
  table,
  {
    '@media': {
      [tabletOnly]: {
        minHeight: TABLET_LIST_BODY_H,
      },
      [media.desktop]: {
        borderCollapse: 'collapse',
        flex: 1,
        minHeight: DESKTOP_LIST_BODY_H,
      },
    },
  },
]);

export const colDate = style({
  width: '14%',
  '@media': {
    [tabletOnly]: {
      width: '20%',
    },
  },
});
export const colName = style({
  width: '36%',
  '@media': {
    [tabletOnly]: {
      width: '32%',
    },
  },
});
export const colCategory = style({
  width: '22%',
  '@media': {
    [tabletOnly]: {
      width: '20%',
    },
  },
});
export const colPrice = style({
  width: '10%',
  '@media': {
    [tabletOnly]: {
      width: '10%',
    },
  },
});
export const colLink = style({
  width: '18%',
  '@media': {
    [tabletOnly]: {
      width: '18%',
    },
  },
});

export const labelBar = style({
  display: 'none',
  '@media': {
    [media.tablet]: {
      display: 'block',
      height: tabletLabelH,
      marginBottom: 0,
      backgroundColor: vars.color.white,
      borderRadius: desktopLabelRadius,
      overflow: 'hidden',
      boxSizing: 'border-box',
      border: `1px solid ${vars.color.line200}`,
    },
    [media.desktop]: {
      height: desktopLabelH,
    },
  },
});

export const theadRow = style({
  backgroundColor: vars.color.white,
  borderBottom: lineDivider,
  '@media': {
    [media.desktop]: {
      borderBottom: 'none',
    },
  },
});

export const th = style({
  padding: '16px 12px',
  textAlign: 'left',
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary500,
  whiteSpace: 'nowrap',
  border: 'none',
  '@media': {
    [media.tablet]: {
      height: tabletLabelH,
      padding: '0 16px',
      verticalAlign: 'middle',
      boxSizing: 'border-box',
    },
    [media.desktop]: {
      height: desktopLabelH,
      padding: '0 24px',
      verticalAlign: 'middle',
      boxSizing: 'border-box',
      fontSize: desktopFontSize,
      lineHeight: `${String(desktopLineHeight)}px`,
    },
  },
});

export const thRight = style([th, { textAlign: 'right' }]);

export const bodyRow = style({
  borderBottom: lineDivider,
  '@media': {
    [tabletOnly]: {
      height: TABLET_ROW_H,
    },
    [media.desktop]: {
      height: DESKTOP_ROW_H,
    },
  },
});

export const td = style({
  padding: '18px 12px',
  verticalAlign: 'middle',
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary950,
  border: 'none',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  '@media': {
    [tabletOnly]: {
      height: TABLET_ROW_H,
      padding: '0 16px',
      boxSizing: 'border-box',
    },
    [media.desktop]: {
      height: DESKTOP_ROW_H,
      padding: '0 24px',
      boxSizing: 'border-box',
      fontSize: desktopFontSize,
      lineHeight: `${String(desktopLineHeight)}px`,
    },
  },
});

export const tdCategory = style([td, { whiteSpace: 'nowrap' }]);
export const tdRight = style([td, { textAlign: 'right' }]);

export const tdDate = style([
  td,
  {
    whiteSpace: 'nowrap',
    '@media': {
      [media.tablet]: {
        paddingRight: 4,
      },
    },
  },
]);

export const tdName = style([
  td,
  {
    whiteSpace: 'normal',
    '@media': {
      [media.tablet]: {
        paddingLeft: 20,
      },
      [media.desktop]: {
        paddingLeft: 24,
      },
    },
  },
]);

export const productCell = style({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      gap: 16,
    },
  },
});

export const thumb = style({
  position: 'relative',
  width: 40,
  height: 40,
  flexShrink: 0,
  borderRadius: 4,
  overflow: 'hidden',
  backgroundColor: vars.color.white,
  '@media': {
    [media.desktop]: {
      width: 56,
      height: 56,
    },
  },
});

export const productName = style({
  fontWeight: 400,
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary950,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  '@media': {
    [media.desktop]: {
      fontSize: desktopFontSize,
      lineHeight: `${String(desktopLineHeight)}px`,
    },
  },
});

export const productNameLink = style([
  productName,
  {
    display: 'block',
    minWidth: 0,
    textDecoration: 'none',
    color: 'inherit',
    ':hover': { textDecoration: 'underline' },
  },
]);

export const linkCell = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 6,
  minWidth: 0,
});

export const linkText = style({
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary950,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      fontSize: desktopFontSize,
      lineHeight: `${String(desktopLineHeight)}px`,
    },
  },
});

export const linkIcon = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: 20,
  height: 20,
  color: vars.color.primaryOrange400,
  textDecoration: 'none',
});

/** 태블릿·데스크톱 표 — 데스크톱만 표시 */
export const registrationDesktop = style({
  display: 'none',
  '@media': {
    [media.desktop]: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0,
    },
  },
});

export {listMain} from '@/styles/listPage.css';