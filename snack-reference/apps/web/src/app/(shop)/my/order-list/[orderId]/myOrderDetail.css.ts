import { style } from '@vanilla-extract/css';
import {
  orderDetailItemsScrollH,
  ORDER_DETAIL_DESKTOP_GRID_COLUMNS,
  ORDER_DETAIL_ITEMS_BOX_H,
  ORDER_DETAIL_ITEMS_BOX_W,
  ORDER_DETAIL_TABLET_ITEMS_BOX_H,
} from '@/app/(admin)/_shared/orderDetail/orderDetail.constants';
import { tabletOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

export {
  page,
  pageTitle,
  stateMessage,
  errorText,
} from '@/app/(admin)/order-history/[orderId]/orderHistoryDetail.css';

export const layout = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
  '@media': {
    [media.tablet]: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
      gap: 40,
      alignItems: 'stretch',
    },
    [media.desktop]: {
      gap: 48,
      gridTemplateColumns: ORDER_DETAIL_DESKTOP_GRID_COLUMNS,
      flex: 1,
      minHeight: 0,
      alignContent: 'start',
    },
  },
});

const DESKTOP_ITEMS_BOX_W = ORDER_DETAIL_ITEMS_BOX_W;
const DESKTOP_ITEMS_BOX_H = ORDER_DETAIL_ITEMS_BOX_H;
const DESKTOP_ITEMS_SCROLL_H = orderDetailItemsScrollH();
export const itemsCol = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  minWidth: 0,
  order: 2,
  '@media': {
    [media.tablet]: { order: 1, minHeight: '100%' },
    [tabletOnly]: { gap: 0 },
    [media.desktop]: { width: '100%', minWidth: 0 },
  },
});

export const itemsColInner = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  '@media': {
    [tabletOnly]: { flex: 1, minHeight: 0, height: '100%' },
    [media.desktop]: { gap: 20 },
  },
});

export const infoCol = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
  minWidth: 0,
  order: 1,
  '@media': {
    [media.tablet]: { order: 2, minHeight: '100%' },
    [tabletOnly]: { gap: 0 },
  },
});

export const infoColInner = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
  flex: 1,
  '@media': {
    [media.tablet]: { gap: 0 },
    [tabletOnly]: { flex: 1, minHeight: 0, height: '100%' },
    [media.desktop]: { gap: 32 },
  },
});

export const itemsSectionTitle = style({
  margin: '0 0 16px',
  fontSize: 16,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: { fontSize: 18, lineHeight: '22px', marginBottom: 20 },
  },
});

export const itemsBox = style({
  borderRadius: 8,
  border: `1px solid ${vars.color.line200}`,
  boxShadow: '0 0 10px rgba(0,0,0,0.08)',
  backgroundColor: vars.color.white,
  padding: '16px 16px 20px',
  boxSizing: 'border-box',
  '@media': {
    [tabletOnly]: {
      height: ORDER_DETAIL_TABLET_ITEMS_BOX_H,
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    },
    [media.desktop]: {
      width: '100%',
      maxWidth: DESKTOP_ITEMS_BOX_W,
      height: DESKTOP_ITEMS_BOX_H,
      padding: '20px 24px 24px',
      display: 'flex',
      flexDirection: 'column',
    },
  },
});

export const itemsScroll = style({
  maxHeight: 280,
  overflowY: 'auto',
  '@media': {
    [tabletOnly]: {
      flex: 1,
      minHeight: 0,
      maxHeight: 'none',
      overflowY: 'auto',
    },
    [media.desktop]: {
      flex: '1 1 auto',
      minHeight: 0,
      height: DESKTOP_ITEMS_SCROLL_H,
      maxHeight: DESKTOP_ITEMS_SCROLL_H,
    },
  },
});

export const summaryRow = style({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'baseline',
  gap: 8,
  flexWrap: 'wrap',
  marginTop: 12,
  padding: '0 4px',
  '@media': {
    [media.desktop]: { marginTop: 16, padding: '0 8px' },
  },
});

export const summaryLabel = style({
  fontSize: 16,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const summaryValue = style({
  fontSize: 22,
  fontWeight: 800,
  color: vars.color.primaryOrange400,
  '@media': {
    [media.desktop]: { fontSize: 24 },
  },
});

const actionBtnBase = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  minHeight: 52,
  padding: '14px 16px',
  borderRadius: 14,
  fontSize: 15,
  fontWeight: 700,
  lineHeight: '20px',
  textDecoration: 'none',
  boxSizing: 'border-box',
  cursor: 'pointer',
  border: 'none',
});

export const itemsActionBar = style({
  display: 'none',
  '@media': {
    [tabletOnly]: { display: 'flex', marginTop: 'auto', paddingTop: 20, flexShrink: 0 },
    [media.desktop]: {
      display: 'flex',
      flexDirection: 'row',
      gap: 16,
      marginTop: 24,
      paddingTop: 0,
    },
  },
});

export const infoCartBar = style({
  display: 'none',
  '@media': {
    [tabletOnly]: { display: 'flex', marginTop: 'auto', paddingTop: 20, flexShrink: 0 },
  },
});

export const itemsActionBarSlot = style({
  '@media': {
    [media.desktop]: { flex: 1, minWidth: 0, display: 'flex' },
  },
});

export const mobileActionBar = style({
  display: 'flex',
  flexDirection: 'row',
  gap: 12,
  marginTop: 24,
  '@media': {
    [media.tablet]: { display: 'none' },
  },
});

export const btnList = style([
  actionBtnBase,
  {
    backgroundColor: vars.color.background500,
    color: vars.color.primaryOrange400,
  },
]);

export const btnCart = style([
  actionBtnBase,
  {
    backgroundColor: vars.color.primaryOrange400,
    color: vars.color.white,
    ':disabled': { opacity: 0.55, cursor: 'not-allowed' },
  },
]);

export const btnCartInItemsCol = style({
  display: 'none',
  width: '100%',
  '@media': {
    [media.desktop]: { display: 'flex' },
  },
});

export const btnCartLabelDesktop = style({
  display: 'none',
  '@media': {
    [media.desktop]: { display: 'inline' },
  },
});

export const btnCartLabelMobile = style({
  display: 'inline',
  '@media': {
    [media.desktop]: { display: 'none' },
  },
});

export const resultTitleDesktop = style({
  display: 'none',
  '@media': {
    [media.desktop]: { display: 'inline' },
  },
});

export const resultTitleMobile = style({
  display: 'inline',
  '@media': {
    [media.desktop]: { display: 'none' },
  },
});

export const pendingCancelWrap = style({
  marginTop: 4,
});

export const errorBackLink = style({
  display: 'inline-block',
  marginTop: 16,
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.primaryOrange400,
  textDecoration: 'none',
});
