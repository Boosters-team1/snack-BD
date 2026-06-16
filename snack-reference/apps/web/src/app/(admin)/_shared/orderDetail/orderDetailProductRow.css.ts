import { style } from '@vanilla-extract/css';
import {
  orderDetailItemRowH,
  orderDetailItemsScrollH,
} from './orderDetail.constants';
import { media, vars } from '@/styles/vars.css';
import { tabletOnly } from '@/styles/mediaQueries';

const DESKTOP_ITEMS_SCROLL_H = orderDetailItemsScrollH();
const DESKTOP_ITEM_ROW_H = orderDetailItemRowH(DESKTOP_ITEMS_SCROLL_H);

export const itemRow = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  padding: '14px 4px',
  boxSizing: 'border-box',
  borderBottom: `1px solid ${vars.color.primary100}`,
  selectors: {
    '&:last-child': { borderBottom: 'none' },
  },
  '@media': {
    [media.desktop]: {
      minHeight: DESKTOP_ITEM_ROW_H,
      padding: '34px 8px',
      gap: 10,
      justifyContent: 'center',
    },
    [tabletOnly]: {
      padding: '32px 8px',  // 상품 간 간격
    },
  },
});

export const itemTop = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 12,
  width: '100%',
});

export const itemLeft = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 12,
  minWidth: 0,
  flex: 1,
});

export const itemTextStack = style({
  minWidth: 0,
  flex: 1,
});

export const itemCategory = style({
  margin: '0 0 4px',
  fontSize: 13,
  fontWeight: 400,
  lineHeight: '16px',
  color: vars.color.primary500,
});

export const itemThumb = style({
  position: 'relative',
  width: 40,
  height: 40,
  flexShrink: 0,
  '@media': {
    [media.desktop]: { width: 56, height: 56 },
  },
});

export const itemName = style({
  margin: 0,
  fontSize: 14,
  fontWeight: 500,
  lineHeight: '18px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: { fontSize: 16, lineHeight: '22px', fontWeight: 500 },
  },
});

export const itemUnitPrice = style({
  margin: 0,
  flexShrink: 0,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '18px',
  color: vars.color.primary950,
  whiteSpace: 'nowrap',
  '@media': {
    [media.desktop]: { fontSize: 16, lineHeight: '22px' },
  },
});

export const itemBottom = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  gap: 12,
});

export const itemQty = style({
  margin: 0,
  fontSize: 13,
  fontWeight: 700,
  lineHeight: '16px',
  color: vars.color.primary500,
  '@media': {
    [media.desktop]: { fontSize: 14, lineHeight: '18px' },
  },
});

/** 마지막 품목 아래에도 구분선 유지 */
export const itemRowKeepLastDivider = style({
  selectors: {
    '&:last-child': {
      borderBottom: `1px solid ${vars.color.primary100}`,
    },
  },
});

export const itemSubtotal = style({
  margin: 0,
  fontSize: 16,
  fontWeight: 800,
  lineHeight: '20px',
  color: vars.color.primary700,
  whiteSpace: 'nowrap',
  '@media': {
    [media.desktop]: { fontSize: 18, lineHeight: '24px' },
  },
});
