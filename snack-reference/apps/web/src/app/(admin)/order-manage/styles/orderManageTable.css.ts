import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import {
  LIST_TABLE_DESKTOP_FONT_SIZE,
  LIST_TABLE_DESKTOP_LINE_HEIGHT,
} from '@/styles/listPage.constants';
import {
  
  
  
  
  
  
  
  
  
  listTd,
  
  
  
} from '@/styles/listPage.css';
import { tabletOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';



export const colCheck = style({
  width: '4%',
});

export const colDate = style({
  width: '14%',
  '@media': { [tabletOnly]: { width: '18%' } },
});
export const colProduct = style({
  width: '30%',
  '@media': { [tabletOnly]: { width: '28%' } },
});
export const colAmount = style({
  width: '14%',
  '@media': { [tabletOnly]: { width: '14%' } },
});
export const colRequester = style({
  width: '14%',
  '@media': { [tabletOnly]: { width: '14%' } },
});
export const colRemark = style({
  width: '26%',
  '@media': { [tabletOnly]: { width: '26%' } },
});

export const td = listTd;

export const tdCenter = style([td, { textAlign: 'center' }]);
export const tdDate = style([td, { whiteSpace: 'nowrap' }]);
export const tdAmount = style([td, { textAlign: 'right' }]);
export const tdRequester = style([td, { textAlign: 'center' }]);
export const tdRemark = style([td, { textAlign: 'right' }]);

export const tdActions = style([
  tdRemark,
  {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
    flexWrap: 'wrap',
    position: 'relative',
    zIndex: 1,
  },
]);

export const productTitle = style({
  margin: 0,
  fontWeight: 400,
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: {
      fontSize: LIST_TABLE_DESKTOP_FONT_SIZE,
      lineHeight: LIST_TABLE_DESKTOP_LINE_HEIGHT,
    },
  },
});

export const productTitleLink = style([
  productTitle,
  {
    display: 'inline-block',
    textDecoration: 'none',
    cursor: 'pointer',
    selectors: {
      '&:hover': {
        color: vars.color.primaryOrange400,
        textDecoration: 'underline',
      },
    },
  },
]);

export const productSub = style({
  margin: '4px 0 0',
  fontSize: 12,
  lineHeight: '16px',
  color: vars.color.primary500,
  '@media': {
    [media.desktop]: {
      fontSize: 14,
      lineHeight: '20px',
    },
  },
});

export const rejectBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '10px 18px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary300}`,
  backgroundColor: vars.color.white,
  color: vars.color.primary700,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 600,
  lineHeight: '18px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  ':disabled': { opacity: 0.5, cursor: 'not-allowed' },
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      padding: '12px 20px',
    },
  },
});

export const approveBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '10px 18px',
  borderRadius: 8,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 600,
  lineHeight: '18px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  ':disabled': { opacity: 0.5, cursor: 'not-allowed' },
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      padding: '12px 20px',
    },
  },
});

/** 구매요청 결재 — 반려 버튼과 동일한 테두리·글자색 */
export const cancelApprovalBtn = rejectBtn;

export const payBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '10px 18px',
  borderRadius: 8,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 600,
  lineHeight: '18px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  ':disabled': { opacity: 0.5, cursor: 'not-allowed' },
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      padding: '12px 20px',
    },
  },
});

export const desktopTable = style({
  display: 'none',
  '@media': {
    [media.desktop]: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
    },
  },
});

/** 모바일·태블릿: 카드형 (상품 이미지 포함) */
export const cardList = style({
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    [media.desktop]: { display: 'none' },
  },
});

export const cardItem = style({
  padding: '20px 16px',
  '@media': {
    [media.tablet]: {
      padding: '24px',
    },
  },
});

export const cardItemDivider = style({
  borderBottom: `1px solid ${vars.color.primary200}`,
});

export const mobileTopRow = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 12,
  marginBottom: 16,
});

export const thumb = style({
  position: 'relative',
  width: 72,
  height: 72,
  flexShrink: 0,
  borderRadius: 4,
  overflow: 'hidden',
  backgroundColor: vars.color.white,
  border: `1px solid ${vars.color.primary100}`,
});

export const mobileProductBlock = style({
  flex: 1,
  minWidth: 0,
});

export const mobileProductTitle = style({
  margin: 0,
  fontWeight: 700,
  fontSize: 14,
  lineHeight: '18px',
  color: vars.color.primary950,
});

export const mobileProductTitleLink = style([
  mobileProductTitle,
  {
    display: 'block',
    textDecoration: 'none',
    cursor: 'pointer',
    selectors: {
      '&:hover': {
        color: vars.color.primaryOrange400,
        textDecoration: 'underline',
      },
    },
  },
]);

export const mobileProductSub = style({
  margin: '6px 0 0',
  fontSize: 12,
  lineHeight: '15px',
  color: vars.color.primary500,
});

export const mobileActionsWrap = style({
  display: 'flex',
  flexShrink: 0,
  alignSelf: 'flex-start',
  gap: 8,
});

export const mobileRejectBtn = style([
  rejectBtn,
  {
    padding: '8px 12px',
    fontSize: 12,
  },
]);

export const mobileApproveBtn = style([
  approveBtn,
  {
    padding: '8px 12px',
    fontSize: 12,
  },
]);

export const mobileCancelApprovalBtn = mobileRejectBtn;

export const mobilePayBtn = style([
  payBtn,
  {
    padding: '8px 12px',
    fontSize: 12,
  },
]);

export const mobileMetaRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 0',
  fontSize: 14,
  lineHeight: '18px',
});

/** 주문금액 — 하단 구분선만 (상품 영역·구매요청일 사이) */
export const mobileMetaRowAmount = style([
  mobileMetaRow,
  {
    borderBottom: `1px solid ${vars.color.primary100}`,
  },
]);

const ORDER_AMOUNT_TEXT = '#1F1F1F';

export const mobileMetaAmountLabel = style({
  color: ORDER_AMOUNT_TEXT,
  fontWeight: 700,
});

export const mobileMetaAmountValue = style({
  fontWeight: 700,
  color: ORDER_AMOUNT_TEXT,
});

export const mobileMetaLabel = style({
  color: vars.color.primary500,
});

export const mobileMetaValue = style({
  fontWeight: 700,
  color: vars.color.primary950,
});

export const mobileMetaValueMuted = style({
  fontWeight: 400,
  color: vars.color.primary500,
});

export const loadingText = style({
  textAlign: 'center',
  padding: '64px 24px',
  color: vars.color.primary600,
  fontSize: 15,
});

export const emptyWrap = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  padding: '32px 20px 48px',
  minHeight: 0,
  '@media': {
    [media.tablet]: {
      paddingTop: 48,
      paddingBottom: 56,
    },
    [media.desktop]: {
      paddingTop: 64,
      paddingBottom: 64,
    },
  },
});

export const emptyArtBlock = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  marginBottom: 28,
  '@media': {
    [media.desktop]: {
      marginBottom: 32,
    },
  },
});

/** 구매 요청 빈 상태 (`/ic_empty_order.svg`, 280×200) */
export const emptyIllustration = style({
  display: 'block',
  width: 200,
  height: 'auto',
  maxWidth: '100%',
  '@media': {
    [media.tablet]: {
      width: 240,
    },
    [media.desktop]: {
      width: 280,
    },
  },
});

export const emptyTitle = style({
  margin: '0 0 10px',
  fontSize: 18,
  fontWeight: 800,
  lineHeight: '26px',
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  '@media': {
    [media.tablet]: {
      fontSize: 20,
      lineHeight: '28px',
    },
    [media.desktop]: {
      fontSize: 24,
      lineHeight: '32px',
      marginBottom: 12,
    },
  },
});

export const emptySub = style({
  margin: 0,
  fontSize: 14,
  fontWeight: 400,
  lineHeight: '22px',
  color: vars.color.primary600,
  maxWidth: 300,
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      lineHeight: '24px',
      maxWidth: 360,
    },
  },
});

export const errorText = style({
  color: vars.color.error500,
  padding: '16px 0',
});

export {listBodyRow as bodyRow, listBodyRowDivider as bodyRowDivider, listBodyRowPlaceholder as bodyRowPlaceholder, listBodyTable as bodyTable, listLabelBarDesktop as labelBar, listLabelTable as labelTable, listMain, listTable as table, listTableCardWithTabletClear as tableCard, listTh as th, listThCenter as thCenter, listThRight as thRight} from '@/styles/listPage.css';