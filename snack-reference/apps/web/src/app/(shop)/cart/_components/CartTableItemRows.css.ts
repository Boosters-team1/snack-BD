import { style } from '@vanilla-extract/css';
import { cartDesktopRowH } from '../cartPage.constants';
import { cartDesktopRowLast } from '../styles/cartPageTable.css';
import { media, vars } from '@/styles/vars.css';
import { pretendard } from '@/styles/fonts';
import { mobileOnly, tabletOnly, belowAppDesktop } from '@/styles/mediaQueries';

/** 행 내 버튼·스테퍼용 (페이지 레이아웃의 `cartPage.css` baseButton 과 동일 규약) */
const baseButton = style({
  fontFamily: pretendard,
  border: 'none',
  cursor: 'pointer',
  boxSizing: 'border-box',
  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

const baseCellStack = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
});

const desktopColDivider = style({
  '@media': {
    [media.desktop]: { borderRight: `1px solid ${vars.color.primary200}` },
  },
});

/** 데스크톱 데이터 `tr` */
export const bodyRow = style({});

const bodyTdBase = style({
  padding: '12px 8px',
  verticalAlign: 'middle',
  borderBottom: `1px solid ${vars.color.primary100}`,
  '@media': {
    [media.tablet]: { padding: '24px 12px' },
    [media.desktop]: { height: cartDesktopRowH, boxSizing: 'border-box' },
  },
  selectors: {
    [`${cartDesktopRowLast} &`]: { borderBottom: 'none' },
  },
});

/** 상품정보 셀 — 우측 세로줄 */
export const bodyTd = style([bodyTdBase, desktopColDivider]);

/** 체크박스 열 — 구분선 없음 */
export const bodyTdCenter = style([bodyTdBase, { textAlign: 'center' }]);

/**
 * 데스크톱: 상품열은 세로 가운데 유지한 채, 체크박스만 × 버튼(셀 상단 24px) 높이에 가깝게 보정.
 */
export const desktopCheckboxAlignWithRemove = style({
  '@media': {
    [media.desktop]: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: 'translateY(calc(-40px + 12px))',
    },
  },
});

/** 수량 — 우측 세로줄 */
export const bodyTdQty = style([bodyTdBase, desktopColDivider, { textAlign: 'center', verticalAlign: 'middle' }]);

/** 주문 금액 — 우측 세로줄 */
export const bodyTdOrder = style([bodyTdBase, desktopColDivider, { textAlign: 'center', verticalAlign: 'middle' }]);

/** 배송 정보 — 구분선 없음 */
export const bodyTdRight = style([bodyTdBase, { textAlign: 'center', verticalAlign: 'middle' }]);

/** 데스크톱 전용 데이터 행 */
export const cartRowDesktop = style({
  '@media': {
    [belowAppDesktop]: { display: 'none' },
  },
});

/** 모바일·태블릿 카드 행 */
export const cartRowMobile = style({
  display: 'none',
  '@media': {
    [belowAppDesktop]: { display: 'table-row' },
  },
});

export const mobileCartCardTd = style({
  padding: 0,
  verticalAlign: 'top',
  borderBottom: `1px solid ${vars.color.primary100}`,
});

export const mobileCartCardTdLast = style({
  borderBottom: 'none',
});

export const mobileCartCard = style({
  padding: '14px 12px 16px',
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: { padding: '18px 16px 20px' },
  },
});

/** 1줄: 체크박스 · 삭제 X */
export const mobileCartToolbar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 12,
});

export const mobileRemoveBtn = style([
  baseButton,
  {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: vars.color.white,
    color: vars.color.primary600,
    fontSize: 18,
    lineHeight: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 0 1px rgba(0,0,0,0.06)',
    ':hover': { color: vars.color.error500 },
  },
]);

/**
 * 모바일·태블릿 카드: 하단 행에서 수량 스테퍼와 즉시 구매/요청 버튼은 시안처럼 **동일 너비(약 50/50)**.
 */
export const mobileCartBody = style({
  display: 'grid',
  columnGap: 12,
  rowGap: 12,
  marginBottom: 14,
  '@media': {
    [mobileOnly]: {
      gridTemplateColumns: 'auto 1fr',
      gridTemplateRows: 'auto auto',
      alignItems: 'start',
    },
    [tabletOnly]: {
      gridTemplateColumns: 'auto 1fr',
      gridTemplateRows: 'auto auto',
      alignItems: 'stretch',
      columnGap: 16,
    },
  },
});

export const mobileCartGridThumb = style({
  gridColumn: '1',
  gridRow: '1',
  alignSelf: 'start',
  '@media': {
    [tabletOnly]: {
      gridRow: '1 / 3',
    },
  },
});

export const mobileCartGridText = style({
  gridColumn: '2',
  gridRow: '1',
  minWidth: 0,
  alignSelf: 'start',
});

/** 수량 · 즉시 구매/요청 — 동일 너비(시안 50/50) */
export const mobileCartQtyRow = style({
  display: 'flex',
  alignItems: 'stretch',
  gap: 10,
  justifyContent: 'flex-start',
  flexWrap: 'nowrap',
  gridColumn: '1 / -1',
  gridRow: '2',
  '@media': {
    [mobileOnly]: {
      width: '100%',
      gap: 10,
    },
    [tabletOnly]: {
      gridColumn: '2',
      gridRow: '2',
      alignSelf: 'end',
      width: '100%',
      gap: 12,
    },
  },
});

export const mobileCartQtyGrow = style({
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'stretch',
});

export const mobileCartInstantWrap = style({
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  alignItems: 'stretch',
  justifyContent: 'stretch',
});

/** 시안 하단: 주문금액 블록 */
export const mobileCartBreakdown = style({
  paddingTop: 12,
  borderTop: `1px solid ${vars.color.primary100}`,
});

export const mobileCartBreakdownTotal = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 8,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const mobileCartBreakdownTotalVal = style({
  fontWeight: 800,
});

export const mobileCartBreakdownRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontFamily: pretendard,
  fontSize: 12,
  fontWeight: 500,
  color: vars.color.primary600,
  marginBottom: 4,
  '@media': {
    [media.tablet]: { fontSize: 13 },
  },
});

// --- 상품 행(데스크톱 셀 + 모바일 텍스트) ---

export const productCell = style({ position: 'relative', minWidth: 0 });
export const productTextCol = style({ minWidth: 0 });

export const productInner = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 8,
  paddingRight: 28,
  '@media': { [media.tablet]: { gap: 16, paddingRight: 32 }, [media.desktop]: { alignItems: 'center' } },
});

export const removeBtn = style([
  baseButton,
  {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: vars.color.white,
    color: vars.color.primary600,
    fontSize: 15,
    lineHeight: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 0 1px rgba(0,0,0,0.06)',
    ':hover': { color: vars.color.error500 },
  },
]);

export const thumb = style({
  position: 'relative',
  display: 'block',
  width: 56,
  height: 56,
  borderRadius: 6,
  overflow: 'hidden',
  backgroundColor: vars.color.background500,
  flexShrink: 0,
  border: `1px solid ${vars.color.primary100}`,
  '@media': { [media.tablet]: { width: 80, height: 80, borderRadius: 8 } },
});

export const nameLink = style({
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  fontSize: 13,
  fontWeight: 600,
  color: vars.color.primary950,
  textDecoration: 'none',
  lineHeight: '18px',
  marginBottom: 4,
  wordBreak: 'break-all',
  ':hover': { textDecoration: 'underline' },
  '@media': { [media.tablet]: { fontSize: 15, lineHeight: '22px', marginBottom: 6 } },
});

export const unitPrice = style({
  fontSize: 12,
  color: vars.color.primary600,
  fontWeight: 500,
  '@media': { [media.tablet]: { fontSize: 14 } },
});

export const orderCellStack = style([baseCellStack]);
export const deliveryCellStack = style([baseCellStack]);

export const lineTotal = style({
  fontSize: 13,
  fontWeight: 700,
  color: vars.color.primary950,
  marginBottom: 6,
  '@media': { [media.tablet]: { fontSize: 15, marginBottom: 8 } },
});

export const instantBtn = style([
  baseButton,
  {
    padding: '6px 8px',
    borderRadius: 6,
    backgroundColor: vars.color.primaryOrange400,
    color: vars.color.white,
    fontSize: 11,
    fontWeight: 700,
    lineHeight: '14px',
    whiteSpace: 'nowrap',
    minHeight: 30,
    '@media': {
      [media.tablet]: { padding: '10px 16px', borderRadius: 8, fontSize: 13, lineHeight: '16px', minHeight: 36 },
    },
  },
]);

/** 모바일·태블릿 카드에서 수량 컬럼과 같은 너비의 반쪽을 버튼이 채움 */
export const instantBtnCartRowHalf = style({
  '@media': {
    [belowAppDesktop]: {
      width: '100%',
      boxSizing: 'border-box',
      flex: 1,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      whiteSpace: 'nowrap',
    },
  },
});

export const qtyWrap = style({
  display: 'inline-flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
});

export const deliveryText = style({
  fontSize: 13,
  fontWeight: 600,
  color: vars.color.primary900,
  marginBottom: 2,
  '@media': { [media.tablet]: { fontSize: 14, marginBottom: 4 } },
});

export const deliverySub = style({
  fontSize: 11,
  color: vars.color.primary500,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  '@media': { [media.tablet]: { fontSize: 12 } },
});
