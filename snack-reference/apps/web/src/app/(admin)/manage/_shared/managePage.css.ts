import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

export const pageTitle = style({
  margin: 0,
  fontSize: 22,
  lineHeight: '28px',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  flexShrink: 0,
  '@media': {
    [media.tablet]: {
      fontSize: 24,
      lineHeight: '30px',
    },
    [media.desktop]: {
      fontSize: 30,
      lineHeight: '38px',
    },
  },
});

export const pageHead = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: 16,
  width: '100%',
  flexShrink: 0,
  flexGrow: 0,
  '@media': {
    [media.desktop]: {
      gap: 22,
    },
  },
});

export const toolbarCluster = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-end',
  flexWrap: 'wrap',
  gap: 12,
  width: '100%',
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      gap: 14,
    },
  },
});

export const searchWrap = style({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  flex: '0 1 auto',
  width: '100%',
  maxWidth: 320,
  minWidth: 0,
  minHeight: 52,
  padding: '0 16px',
  borderRadius: 14,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  boxShadow: vars.shadow.header,
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      minHeight: 54,
      borderRadius: 16,
      maxWidth: 560,
    },
    [media.desktop]: {
      maxWidth: 560,
      minHeight: 58,
      padding: '0 18px',
    },
  },
});

/** 카테고리 필터 등 — 검색창이 툴바에서 늘어날 때 */
export const searchWrapFlex = style({
  flex: '1 1 auto',
  '@media': {
    [media.tablet]: {
      maxWidth: 400,
    },
    [media.desktop]: {
      maxWidth: 440,
    },
  },
});

/** 회원·카테고리 목록 페이지 공통 래퍼 */
export const managePage = style({
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minHeight: 0,
  width: '100%',
});

export const contentGrow = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
});

export const tableBody = style({
  flex: 1,
  minHeight: 0,
});

export const searchIcon = style({
  flexShrink: 0,
  color: vars.color.primary500,
  fontSize: 18,
  lineHeight: 1,
  '@media': {
    [media.desktop]: {
      fontSize: 20,
    },
  },
});

export const searchInput = style({
  flex: 1,
  minWidth: 0,
  border: 'none',
  outline: 'none',
  background: 'transparent',
  fontSize: 15,
  lineHeight: '20px',
  color: vars.color.primary950,
  fontFamily: 'inherit',
  '@media': {
    [media.desktop]: {
      fontSize: 17,
      lineHeight: '26px',
    },
  },
  selectors: {
    '&::placeholder': {
      color: vars.color.primary500,
    },
  },
});

export const emptyWrap = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  padding: '48px 20px 32px',
  gap: 16,
  marginTop: 24,
  flex: 1,
  minHeight: 0,
});

export const emptyArt = style({
  width: 160,
  height: 160,
  borderRadius: 24,
  background: `linear-gradient(145deg, ${vars.color.background500}, ${vars.color.white})`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 64,
  lineHeight: 1,
});

export const emptyTitle = style({
  margin: 0,
  fontSize: 18,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const emptySub = style({
  margin: 0,
  fontSize: 14,
  lineHeight: '22px',
  color: vars.color.primary600,
  maxWidth: 320,
});

export const mutedBody = style({
  marginTop: 16,
  fontSize: 15,
  lineHeight: 1.6,
  color: vars.color.primary600,
});

export const loadingTop = style({
  marginTop: 32,
});
