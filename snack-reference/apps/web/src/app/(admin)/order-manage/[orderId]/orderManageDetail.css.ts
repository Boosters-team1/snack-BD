import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { tabletOnly } from '@/styles/mediaQueries';
import {
  orderDetailItemsScrollH,
  ORDER_DETAIL_DESKTOP_GRID_COLUMNS,
  ORDER_DETAIL_ITEMS_BOX_H,
  ORDER_DETAIL_ITEMS_BOX_W,
  ORDER_DETAIL_TABLET_ITEMS_BOX_H,
} from '@/app/(admin)/_shared/orderDetail/orderDetail.constants';
import { media, vars } from '@/styles/vars.css';

const tabletUp = media.tablet;

const DESKTOP_ITEMS_BOX_W = ORDER_DETAIL_ITEMS_BOX_W;
const DESKTOP_ITEMS_BOX_H = ORDER_DETAIL_ITEMS_BOX_H;
const DESKTOP_ITEMS_SCROLL_H = orderDetailItemsScrollH();

export const page = style({
  width: '100%',
  boxSizing: 'border-box',
  padding: '20px 16px 32px',
  fontFamily: pretendard,
  '@media': {
    [media.tablet]: { padding: '28px 24px 48px' },
    [media.desktop]: {
      maxWidth: 1920,
      marginLeft: 'auto',
      marginRight: 'auto',
      padding: '40px 120px 56px',
    },
  },
});

export const pageTitle = style({
  margin: '0 0 24px',
  fontSize: 18,
  fontWeight: 700,
  lineHeight: '22px',
  color: vars.color.primary950,
  '@media': {
    [media.tablet]: { fontSize: 20, lineHeight: '26px', marginBottom: 32 },
    [media.desktop]: { fontSize: 22, lineHeight: '28px', marginBottom: 40 },
  },
});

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

export const leftCol = style({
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

export const leftColContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  '@media': {
    [tabletOnly]: { flex: 1, minHeight: 0 },
    [media.desktop]: { gap: 20 },
  },
});

export const rightCol = style({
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

export const rightColContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
  '@media': {
    [media.tablet]: { gap: 28 },
    [tabletOnly]: { flex: 1, minHeight: 0 },
    [media.desktop]: { gap: 28 },
  },
});

export const itemsSectionTitle = style({
  margin: 0,
  fontSize: 16,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: { fontSize: 18, lineHeight: '22px' },
  },
});

export const itemsPanel = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      width: '100%',
      maxWidth: DESKTOP_ITEMS_BOX_W,
      minWidth: 0,
      gap: 20,
    },
  },
});

export const itemsBox = style({
  borderRadius: 8,
  border: `1px solid ${vars.color.primaryOrange300}`,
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
  alignItems: 'center',
  gap: 12,
  padding: '0 4px',
  flexShrink: 0,
  '@media': {
    [media.desktop]: {
      padding: '0 8px',
      gap: 16,
      alignItems: 'flex-end',
    },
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

export const btnReject = style({
  width: '100%',
  minHeight: 56,
  borderRadius: 8,
  border: 'none',
  backgroundColor: vars.color.primary100,
  color: vars.color.primary700,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
  selectors: {
    '&:disabled': { opacity: 0.5, cursor: 'not-allowed' },
  },
  '@media': {
    [media.tablet]: { minHeight: 64, fontSize: 16 },
    [media.desktop]: { minHeight: 64 },
  },
});

export const btnApprove = style({
  width: '100%',
  minHeight: 56,
  borderRadius: 8,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
  selectors: {
    '&:disabled': { opacity: 0.5, cursor: 'not-allowed' },
  },
  '@media': {
    [media.tablet]: { minHeight: 64, fontSize: 16 },
    [media.desktop]: { minHeight: 64 },
  },
});

/** 승인하기와 동일한 primary CTA */
export const btnPay = btnApprove;

/** 태블릿: 왼쪽 열 하단 — 승인 버튼과 같은 높이에 맞춤 */
export const tabletRejectActions = style({
  display: 'none',
  '@media': {
    [tabletOnly]: {
      display: 'block',
      marginTop: 'auto',
      paddingTop: 24,
      width: '100%',
    },
  },
});

/** 태블릿: 오른쪽 열 하단 */
export const tabletApproveActions = style({
  display: 'none',
  '@media': {
    [tabletOnly]: {
      display: 'block',
      marginTop: 'auto',
      paddingTop: 24,
      width: '100%',
    },
  },
});

/** 데스크탑: 요청 품목 아래 두 버튼 나란히 */
export const desktopActionsRow = style({
  display: 'none',
  '@media': {
    [media.desktop]: {
      display: 'flex',
      gap: 20,
      marginTop: 24,
      width: DESKTOP_ITEMS_BOX_W,
      maxWidth: '100%',
    },
  },
});

export const desktopBtnReject = style([
  btnReject,
  {
    '@media': {
      [media.desktop]: { flex: '1 1 0' },
    },
  },
]);

export const desktopBtnApprove = style([
  btnApprove,
  {
    '@media': {
      [media.desktop]: { flex: '1.15 1 0' },
    },
  },
]);

export const mobileFooter = style({
  display: 'flex',
  gap: 12,
  order: 3,
  marginTop: 4,
  '@media': {
    [tabletUp]: { display: 'none' },
  },
});

export const stateMessage = style({
  margin: '48px 0',
  textAlign: 'center',
  fontSize: 15,
  color: vars.color.primary600,
});

export const errorText = style({
  margin: '48px 0',
  textAlign: 'center',
  fontSize: 15,
  color: vars.color.error500,
});

export const backLink = style({
  display: 'inline-block',
  marginTop: 16,
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.primaryOrange400,
  textDecoration: 'none',
});
