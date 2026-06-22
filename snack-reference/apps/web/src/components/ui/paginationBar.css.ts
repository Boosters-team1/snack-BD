import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { media, vars } from '@/styles/vars.css';

/** 목록·공통 페이지네이션 nav */
export const nav = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 4,
  marginTop: 32,
  flexWrap: 'nowrap',
  width: '100%',
  maxWidth: '100%',
  '@media': {
    [media.tablet]: {
      gap: 8,
    },
    [media.desktop]: {
      marginTop: 'auto',
      paddingTop: 40,
    },
  },
});

/** 관리 탭: 모바일부터 flex 하단 고정 */
export const navStickBottom = style({
  marginTop: 'auto',
  paddingTop: 24,
  '@media': {
    [media.desktop]: {
      paddingTop: 36,
      gap: 10,
    },
  },
});

/** 장바구니: 위쪽 여백만 조정 (nav + className) */
export const navCart = style({
  marginTop: 16,
  '@media': {
    [media.tablet]: { marginTop: 24 },
    [media.desktop]: { marginTop: 28 },
  },
});

const btnBase = {
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  boxSizing: 'border-box' as const,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  ':disabled': { opacity: 0.35, cursor: 'not-allowed' },
};

export const btn = style([
  btnBase,
  {
    flexShrink: 0,
    minWidth: 28,
    height: 32,
    padding: '0 4px',
    borderRadius: 8,
    fontFamily: pretendard,
    fontSize: 14,
    fontWeight: 500,
    color: vars.color.primary500,
    '@media': {
      [media.tablet]: {
        minWidth: 36,
        height: 36,
        padding: '0 8px',
        borderRadius: 10,
        fontSize: 15,
      },
    },
  },
]);

/** 관리 화면: 데스크톱 버튼·글자 확대 */
export const btnLarge = style([
  btn,
  {
    '@media': {
      [media.desktop]: {
        minWidth: 44,
        height: 44,
        fontSize: 17,
        borderRadius: 12,
      },
    },
  },
]);

export const btnActive = style({
  fontWeight: 800,
  color: vars.color.primary950,
});

export const ellipsis = style({
  flexShrink: 0,
  minWidth: 16,
  textAlign: 'center',
  fontSize: 14,
  color: vars.color.primary400,
  '@media': {
    [media.tablet]: {
      minWidth: 24,
      fontSize: 15,
    },
  },
});

/** ‹ › — fontSize는 arrowBtn / arrowBtnLarge 에서만 조정 */
export const arrowBtn = style([
  btn,
  {
    fontSize: 22,
    lineHeight: 1,
    '@media': {
      [media.tablet]: {
        fontSize: 28,
      },
    },
  },
]);

export const arrowBtnLarge = style([
  btnLarge,
  {
    fontSize: 18,
    lineHeight: 1,
    '@media': {
      [media.desktop]: {
        fontSize: 30,
      },
    },
  },
]);
