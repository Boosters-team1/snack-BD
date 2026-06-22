import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { LIST_PAGE_MIN_HEIGHT_DESKTOP, PAGE_MAX_WIDTH } from '@/styles/layout.constants';
import { tabletOnly } from '@/styles/mediaQueries';
import {
  orderDetailItemsScrollH,
  ORDER_DETAIL_ITEMS_BOX_H,
  ORDER_DETAIL_ITEMS_BOX_W,
  ORDER_DETAIL_SUMMARY_H,
} from '@/app/(admin)/_shared/orderDetail/orderDetail.constants';
import { media, vars } from '@/styles/vars.css';

const DESKTOP_ITEMS_BOX_W = ORDER_DETAIL_ITEMS_BOX_W;
const DESKTOP_ITEMS_BOX_H = ORDER_DETAIL_ITEMS_BOX_H;
const DESKTOP_SUMMARY_H = ORDER_DETAIL_SUMMARY_H;
const DESKTOP_ITEMS_SCROLL_H = orderDetailItemsScrollH({ includeSummary: true });

export const page = style({
  width: '100%',
  boxSizing: 'border-box',
  padding: '20px 16px 32px',
  fontFamily: pretendard,
  '@media': {
    [media.tablet]: { padding: '28px 24px 48px' },
    [media.desktop]: {
      width: '100%',
      maxWidth: PAGE_MAX_WIDTH,
      marginLeft: 'auto',
      marginRight: 'auto',
      padding: '40px 120px 48px',
      minHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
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
      gridTemplateColumns: `${String(DESKTOP_ITEMS_BOX_W)}px minmax(0, 1fr)`,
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
    [media.tablet]: { order: 1 },
    [tabletOnly]: { gap: 0 },
    [media.desktop]: { width: DESKTOP_ITEMS_BOX_W, maxWidth: '100%' },
  },
});

export const leftColContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  '@media': {
    [tabletOnly]: { flex: '1 1 auto' },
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
    [media.tablet]: { order: 2 },
    [tabletOnly]: { gap: 0 },
  },
});

export const rightColContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
  '@media': {
    [media.tablet]: { gap: 28 },
    [tabletOnly]: { flex: '1 1 auto' },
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

export const itemsBox = style({
  borderRadius: 8,
  border: `1px solid ${vars.color.primaryOrange300}`,
  boxShadow: '0 0 10px rgba(0,0,0,0.08)',
  backgroundColor: vars.color.white,
  padding: '16px 16px 20px',
  boxSizing: 'border-box',
  '@media': {
    [media.desktop]: {
      width: DESKTOP_ITEMS_BOX_W,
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
  marginBottom: 16,
  '@media': {
    [media.tablet]: { maxHeight: 360 },
    [media.desktop]: {
      flex: '1 1 auto',
      minHeight: 0,
      height: DESKTOP_ITEMS_SCROLL_H,
      maxHeight: DESKTOP_ITEMS_SCROLL_H,
      marginBottom: 16,
    },
  },
});

export const summaryRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '4px 4px 0',
  borderTop: `1px solid ${vars.color.primary100}`,
  flexShrink: 0,
  '@media': {
    [media.desktop]: {
      minHeight: DESKTOP_SUMMARY_H,
      padding: '12px 8px 0',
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
