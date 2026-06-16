import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

/** 오렌지 바 아래 본문 영역 */
export const shell = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  flex: 1,
  minHeight: 0,
  padding: '40px 16px 48px',
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      padding: '56px 24px 64px',
    },
  },
});

export const title = style({
  margin: 0,
  fontWeight: 700,
  fontSize: 22,
  lineHeight: '28px',
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  textAlign: 'center',
  '@media': {
    [media.tablet]: {
      fontSize: 24,
      lineHeight: '30px',
    },
  },
});

export const sub = style({
  margin: '12px 0 0',
  padding: 0,
  fontSize: 14,
  lineHeight: '20px',
  letterSpacing: '-0.02em',
  fontWeight: 500,
  color: vars.color.primary600,
  textAlign: 'center',
  '@media': {
    [media.tablet]: {
      fontSize: 15,
      lineHeight: '22px',
    },
  },
});

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  marginTop: 32,
  gap: 20,
  '@media': {
    [media.tablet]: {
      marginTop: 36,
      gap: 22,
    },
  },
});

/** 읽기 전용 이메일 행: 포커스 시 오렌지 링 없음 */
export const inputRowReadonly = style({
  selectors: {
    '&:focus-within': {
      borderColor: vars.color.primary200,
      boxShadow: vars.shadow.header,
    },
  },
});

export const emailInputReadonly = style({
  selectors: {
    '&:read-only': {
      color: vars.color.primary500,
      cursor: 'default',
    },
  },
});

export const bottomNav = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 4,
  marginTop: 28,
});

export const muted = style({
  margin: 0,
  fontSize: 16,
  lineHeight: '20px',
  letterSpacing: '-0.02em',
  color: vars.color.primary500,
});

export const stateMessage = style({
  margin: 0,
  fontSize: 15,
  lineHeight: '22px',
  color: vars.color.primary700,
  textAlign: 'center',
});

export const stateTitle = style({
  margin: '0 0 8px',
  fontSize: 18,
  fontWeight: 700,
  color: vars.color.primary950,
  textAlign: 'center',
});
