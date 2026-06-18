import { style } from '@vanilla-extract/css';
import { mobileOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

export const header = style({
  position: 'sticky',
  top: 0,
  zIndex: vars.zIndex.header,
  width: '100%',
  flexShrink: 0,
  minHeight: 54,
  height: 54,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  padding: 0,
  backgroundColor: vars.color.white,
  '@media': {
    [media.tablet]: {
      minHeight: 64,
      height: 64,
    },
    [media.desktop]: {
      minHeight: 88,
      height: 88,
    },
  },
});

/** 뷰포트가 1920px보다 넓어도 오렌지 배경은 이 너비까지만 */
export const headerBand = style({
  width: 'min(100%, 1920px)',
  marginLeft: 'auto',
  marginRight: 'auto',
  flex: '1 1 auto',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  minHeight: 0,
  boxSizing: 'border-box',
  padding: '8px 0',
  backgroundColor: vars.color.primaryOrange400,
  boxShadow: vars.shadow.header,
  '@media': {
    [media.tablet]: {
      padding: '10px 0',
    },
    [media.desktop]: {
      padding: 0,
    },
  },
});

export const headerInner = style({
  display: 'flex',
  width: '100%',
  maxWidth: '1920px',
  margin: '0 auto',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'nowrap',
  padding: '0 16px',
  '@media': {
    [media.tablet]: {
      padding: '0 24px',
    },
    [media.desktop]: {
      padding: '0 120px',
    },
  },
});

/** 로그인 등 우측 메뉴 없음 — `headerInner`와 동일하되 로고만 가운데 */
export const headerInnerLoginOnly = style([
  headerInner,
  {
    justifyContent: 'center',
  },
]);

/** 랜딩(/) 모바일(≤743): GNB 로고만 가운데 */
export const headerInnerLandingMobile = style({
  '@media': {
    [mobileOnly]: {
      justifyContent: 'center',
      paddingLeft: 16,
      paddingRight: 16,
    },
  },
});

/** 랜딩(/) 모바일: 헤더에서 로그인·햄버거 숨김 → 본문 버튼으로 이동 */
export const guestRightLandingHideOnMobile = style({
  '@media': {
    [mobileOnly]: {
      display: 'none',
    },
  },
});

export const guestRight = style({
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  marginLeft: 'auto',
});

export const logoBox = style({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  lineHeight: 0,
});

/** `public/ic_logo_gnb.svg` — GNB 오렌지 배경용 */
export const gnbLogo = style({
  height: 28,
  width: 'auto',
  maxWidth: 200,
  objectFit: 'contain',
  display: 'block',
  '@media': {
    [media.tablet]: {
      height: 32,
      maxWidth: 240,
    },
  },
});

/** 주황 GNB 위 자물쇠 SVG — `Image`에 직접 부착 (VE는 `& img` 불가) */
export const lockIconImg = style({
  filter: 'brightness(0) invert(1)',
});

export const icon24 = style({
  position: 'relative',
  width: 24,
  height: 24,
});

export const desktopLinks = style({
  display: 'none',
  '@media': {
    [media.tablet]: {
      display: 'flex',
      alignItems: 'center',
      gap: 40,
    },
  },
});

export const linkRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  textDecoration: 'none',
  color: vars.color.white,
  selectors: {
    '&:hover': {
      color: 'rgba(255, 255, 255, 0.85)',
    },
  },
});

export const linkText = style({
  margin: 0,
  fontWeight: 400,
  fontSize: 16,
});

export const hamburger = style({
  color: vars.color.white,
  cursor: 'pointer',
  '@media': {
    [media.tablet]: {
      display: 'none',
    },
  },
});

export const hamburgerMd = style({
  color: vars.color.white,
  cursor: 'pointer',
  display: 'block',
  '@media': {
    [media.desktop]: {
      display: 'none',
    },
  },
});

export const authRight = style({
  display: 'flex',
  alignItems: 'center',
  gap: 20,
  '@media': {
    [media.tablet]: {
      gap: 40,
    },
    [media.desktop]: {
      gap: 30,
    },
  },
});

export const navDesktop = style({
  display: 'none',
  '@media': {
    [media.desktop]: {
      display: 'flex',
      alignItems: 'center',
      gap: 22,
    },
  },
});

export const navLink = style({
  padding: '0 8px',
  textDecoration: 'none',
  color: vars.color.white,
  fontSize: 16,
  lineHeight: '20px',
  letterSpacing: '-0.02em',
  fontWeight: 600,
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
});

export const navLinkActive = style({
  color: vars.color.white,
  fontWeight: 700,
  textDecoration: 'underline',
  textUnderlineOffset: 4,
});

export const logoutBtn = style({
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  fontSize: 16,
  color: vars.color.white,
  fontWeight: 400,
  padding: 0,
  minHeight: 44,
  display: 'inline-flex',
  alignItems: 'center',
  selectors: {
    '&:hover': {
      opacity: 0.85,
      color: vars.color.white,
    },
  },
});

export const bar = style({
  display: 'none',
  '@media': {
    [media.tablet]: {
      display: 'block',
      width: 1,
      height: 16,
      backgroundColor: 'rgba(255, 255, 255, 0.35)',
    },
  },
});

/** Cart — GNB (태블릿 이상) */
export const cartNavLink = style({
  display: 'none',
  alignItems: 'center',
  gap: 8,
  textDecoration: 'none',
  fontSize: 16,
  lineHeight: '20px',
  fontWeight: 400,
  color: vars.color.white,
  minHeight: 44,
  '@media': {
    [media.tablet]: {
      display: 'inline-flex',
    },
  },
  selectors: {
    '&:hover': {
      color: 'rgba(255, 255, 255, 0.85)',
    },
  },
});

export const cartNavLabel = style({
  margin: 0,
});

export const cartBadge = style({
  minWidth: 22,
  height: 22,
  padding: '0 7px',
  borderRadius: 100,
  backgroundColor: vars.color.white,
  color: vars.color.primaryOrange400,
  fontSize: 12,
  fontWeight: 700,
  lineHeight: '22px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
});

/** Avatar + Profile 텍스트 — 모바일에서도 아바타는 항상 표시 */
export const profileCluster = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  textDecoration: 'none',
  color: vars.color.white,
  minWidth: 44,
  minHeight: 44,
  justifyContent: 'center',
  '@media': {
    [media.tablet]: {
      gap: 10,
      minWidth: 0,
      minHeight: 0,
      justifyContent: 'flex-start',
    },
  },
  selectors: {
    '&:hover': {
      color: 'rgba(255, 255, 255, 0.85)',
    },
  },
});

export const profileLabel = style({
  margin: 0,
  fontSize: 16,
  lineHeight: '20px',
  fontWeight: 400,
  '@media': {
    [mobileOnly]: {
      position: 'absolute',
      width: 1,
      height: 1,
      padding: 0,
      margin: -1,
      overflow: 'hidden',
      clip: 'rect(0,0,0,0)',
      border: 0,
      whiteSpace: 'nowrap',
    },
  },
});

export const leftCluster = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  gap: 0,
  '@media': {
    [media.desktop]: {
      gap: 40,
    },
  },
});
