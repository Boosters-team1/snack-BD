import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

const pretendard = `'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif`;

const galleryShadow = '4px 4px 20px 0 rgba(250, 247, 243, 0.25)';

export const breadcrumb = style({
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  flexWrap: 'wrap',
  marginTop: 16,
  paddingBottom: 0,
  marginBottom: 8,
  boxSizing: 'border-box',
  width: '100%',
  /** 좌우 24 / 120 은 `detailBodyInset`(`productDetailShell.css.ts`)에서 통일 */
  '@media': {
    [media.desktop]: {
      marginBottom: 0,
      gap: 8,
    },
  },
});

export const breadcrumbLink = style({
  fontFamily: pretendard,
  fontSize: 14,
  lineHeight: '20px',
  fontWeight: 400,
  color: vars.color.primary600,
  textDecoration: 'none',
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      lineHeight: '20px',
    },
  },
  ':hover': {
    color: vars.color.primary950,
    textDecoration: 'underline',
  },
});

export const breadcrumbCurrent = style({
  fontFamily: pretendard,
  fontSize: 14,
  lineHeight: '20px',
  fontWeight: 600,
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      lineHeight: '20px',
    },
  },
});

export const breadcrumbSep = style({
  color: vars.color.primary200,
  fontSize: 12,
  lineHeight: 1,
  userSelect: 'none',
});

export const layout = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: 32,
  marginTop: 8,
  boxSizing: 'border-box',
  width: '100%',
  '@media': {
    [media.desktop]: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 48,
    },
  },
});

/** 데스크톱 828×828 + 패딩·센터 정렬 (모바일은 비율 유지하며 축소) */
export const galleryFrame = style({
  display: 'flex',
  flexDirection: 'column',
  boxSizing: 'border-box',
  width: '100%',
  maxWidth: '100%',
  minHeight: 280,
  padding: 24,
  justifyContent: 'center',
  alignItems: 'center',
  gap: 10,
  borderRadius: 20,
  /** 상품목록 썸네일(imageWrap)과 동일 */
  background: '#FFF',
  boxShadow: galleryShadow,
  flexShrink: 0,
  '@media': {
    [media.tablet]: {
      minHeight: 420,
      /** 태블릿도 좌우 24px 시안에 맞춤 */
      padding: 24,
    },
    [media.desktop]: {
      width: 828,
      height: 828,
      maxWidth: 828,
      padding: '73px 120px',
      minHeight: 828,
    },
  },
});

export const galleryImageWrap = style({
  position: 'relative',
  width: '100%',
  flex: '1 1 auto',
  minHeight: 200,
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      minHeight: 0,
      height: '100%',
    },
  },
});

export const infoColumn = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 0,
});

/** 상단 카테고리 라인 — `대분류 · 소분류` */
export const categoryMetaLine = style({
  fontFamily: pretendard,
  fontSize: 14,
  lineHeight: '22px',
  fontWeight: 400,
  color: '#999',
  marginBottom: 12,
});

export const productTitle = style({
  fontFamily: pretendard,
  fontSize: 26,
  fontWeight: 700,
  lineHeight: '36px',
  color: '#1F1F1F',
  margin: 0,
  flex: '1 1 auto',
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      fontSize: 32,
      lineHeight: '42px',
    },
  },
});

export const titleRow = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 8,
  width: '100%',
  marginBottom: 12,
});

export const actionsMenuWrap = style({
  position: 'relative',
  flexShrink: 0,
});

export const kebabBtn = style({
  display: 'inline-flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  width: 40,
  height: 40,
  marginTop: -4,
  padding: 0,
  border: 'none',
  borderRadius: 8,
  backgroundColor: 'transparent',
  color: vars.color.primary700,
  cursor: 'pointer',
  ':hover': {
    backgroundColor: vars.color.primary200,
    color: vars.color.primary950,
  },
});

export const kebabIcon = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
});

export const kebabDot = style({
  width: 4,
  height: 4,
  borderRadius: '50%',
  backgroundColor: 'currentColor',
  flexShrink: 0,
});

export const actionsDropdown = style({
  position: 'absolute',
  right: 0,
  top: '100%',
  marginTop: 4,
  minWidth: 140,
  padding: '6px 0',
  borderRadius: 10,
  backgroundColor: vars.color.white,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.12)',
  border: `1px solid ${vars.color.primary200}`,
  zIndex: 20,
});

export const actionsMenuItem = style({
  display: 'block',
  width: '100%',
  padding: '10px 14px',
  border: 'none',
  background: 'none',
  textAlign: 'left',
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.primary950,
  cursor: 'pointer',
  ':hover': {
    backgroundColor: vars.color.secondaryIllustration02,
  },
});

export const actionsMenuItemDanger = style({
  color: vars.color.primaryOrange400,
});

export const purchaseBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '8px 12px',
  marginBottom: 20,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.secondaryIllustration02,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '18px',
  color: vars.color.primaryOrange400,
});

export const detailPrice = style({
  fontFamily: pretendard,
  fontSize: 32,
  fontWeight: 700,
  lineHeight: '42px',
  color: '#1F1F1F',
  marginBottom: 24,
});

export const divider = style({
  width: '100%',
  height: 1,
  margin: 0,
  border: 'none',
  backgroundColor: vars.color.primary200,
});

export const specList = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  padding: '8px 0 16px',
  gap: 0,
});

export const specRow = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 16,
  padding: '14px 0',
  fontFamily: pretendard,
  fontSize: 15,
  lineHeight: '24px',
});

export const specLabel = style({
  flexShrink: 0,
  fontWeight: 600,
  color: vars.color.primary700,
});

export const specValue = style({
  textAlign: 'right',
  fontWeight: 400,
  color: vars.color.primary950,
});

export const specValueMuted = style({
  color: vars.color.primary600,
});

export const specShippingExtra = style({
  color: vars.color.gray300,
});

export const actionRow = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'stretch',
  gap: 12,
  width: '100%',
  marginTop: 8,
  paddingTop: 8,
});

export const qtyWrap = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  flexShrink: 0,
  boxSizing: 'border-box',
});

export const qtySelect = style({
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 600,
  color: vars.color.primary950,
  border: 'none',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  padding: 0,
  margin: 0,
  appearance: 'none',
  WebkitAppearance: 'none',
  minWidth: 36,
  textAlign: 'center',
});

export const qtyUnit = style({
  fontFamily: pretendard,
  fontSize: 15,
  fontWeight: 500,
  color: vars.color.primary700,
});

export const favoriteBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: 56,
  height: 56,
  padding: 0,
  borderRadius: 8,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: '#FFF',
  boxSizing: 'border-box',
  cursor: 'pointer',
  ':disabled': {
    opacity: 0.55,
    cursor: 'not-allowed',
  },
});

export const addCartBtn = style({
  flex: 1,
  minWidth: 0,
  padding: '14px 20px',
  borderRadius: 8,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  color: '#FFF',
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  lineHeight: '24px',
  cursor: 'pointer',
  ':hover': {
    filter: 'brightness(0.95)',
  },
  ':disabled': {
    opacity: 0.55,
    cursor: 'not-allowed',
  },
});

export const emptyState = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 16,
  /** 가로 인셋은 `detailBodyInset` */
  padding: '48px 0',
  textAlign: 'center',
  boxSizing: 'border-box',
  width: '100%',
});

export const emptyTitle = style({
  fontFamily: pretendard,
  fontSize: 22,
  fontWeight: 700,
  color: vars.color.primary950,
  margin: 0,
});

export const emptyDesc = style({
  fontFamily: pretendard,
  fontSize: 15,
  lineHeight: '24px',
  color: vars.color.primary600,
  margin: 0,
});

export const primaryButton = style({
  marginTop: 8,
  padding: '14px 24px',
  borderRadius: vars.radius.sm,
  border: 'none',
  backgroundColor: vars.color.primary950,
  color: vars.color.white,
  fontFamily: pretendard,
  fontSize: 15,
  fontWeight: 700,
  cursor: 'pointer',
  textDecoration: 'none',
  display: 'inline-block',
  ':hover': {
    opacity: 0.92,
  },
});
