import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

const pretendard = `'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif`;

const accent = vars.color.primaryOrange400;
const accentBorder = vars.color.primaryOrange300;

export const root = style({
  display: 'inline-flex',
  alignItems: 'stretch',
  boxSizing: 'border-box',
  borderRadius: 14,
  border: `1px solid ${accentBorder}`,
  backgroundColor: vars.color.white,
  overflow: 'hidden',
  minWidth: 88,
});

export const rootDetail = style({
  minHeight: 44,
});

export const rootCart = style({
  minHeight: 36,
  minWidth: 76,
  borderRadius: 12,
  '@media': {
    [media.tablet]: {
      minHeight: 40,
      minWidth: 88,
    },
  },
});

/** 장바구니 카드 등에서 행 너비를 채울 때 — 부모가 flex로 남는 공간을 줄 때 사용 */
export const rootCartFullWidth = style([
  rootCart,
  {
    width: '100%',
    maxWidth: '100%',
    boxSizing: 'border-box',
  },
]);

export const valueZone = style({
  display: 'flex',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 4,
  padding: '8px 6px 8px 12px',
  minWidth: 0,
});

export const valueZoneCart = style({
  padding: '6px 4px 6px 10px',
  gap: 3,
  '@media': {
    [media.tablet]: {
      padding: '8px 6px 8px 12px',
      gap: 4,
    },
  },
  selectors: {
    [`${rootCartFullWidth} &`]: {
      flex: 1,
      justifyContent: 'center',
    },
  },
});

export const input = style({
  width: '2.5ch',
  minWidth: '1.5ch',
  maxWidth: 48,
  padding: 0,
  margin: 0,
  border: 'none',
  backgroundColor: 'transparent',
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: '20px',
  color: accent,
  textAlign: 'right',
  outline: 'none',
  MozAppearance: 'textfield',
  selectors: {
    '&::-webkit-outer-spin-button, &::-webkit-inner-spin-button': {
      WebkitAppearance: 'none',
      margin: 0,
    },
    '&:disabled': {
      opacity: 0.5,
    },
  },
});

export const inputCart = style({
  fontSize: 13,
  lineHeight: '18px',
  maxWidth: 40,
  '@media': {
    [media.tablet]: {
      fontSize: 16,
      lineHeight: '20px',
      maxWidth: 48,
    },
  },
  selectors: {
    [`${rootCartFullWidth} &`]: {
      maxWidth: '6rem',
    },
  },
});

export const unit = style({
  flexShrink: 0,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: '20px',
  color: accent,
  userSelect: 'none',
});

export const unitCart = style({
  fontSize: 13,
  lineHeight: '18px',
  '@media': {
    [media.tablet]: {
      fontSize: 16,
      lineHeight: '20px',
    },
  },
});

export const arrowColumn = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  padding: '4px 8px 4px 4px',
  gap: 2,
});

export const arrowColumnCart = style({
  padding: '3px 6px 3px 2px',
  '@media': {
    [media.tablet]: {
      padding: '4px 8px 4px 4px',
    },
  },
});

export const arrowBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 20,
  height: 14,
  padding: 0,
  margin: 0,
  border: 'none',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  color: accent,
  lineHeight: 0,
  ':hover': {
    opacity: 0.75,
  },
  ':disabled': {
    opacity: 0.3,
    cursor: 'not-allowed',
  },
});

export const arrowIcon = style({
  display: 'block',
  width: 0,
  height: 0,
  borderLeft: '5px solid transparent',
  borderRight: '5px solid transparent',
});

export const arrowUp = style([
  arrowIcon,
  {
    borderBottom: `6px solid ${accent}`,
  },
]);

export const arrowDown = style([
  arrowIcon,
  {
    borderTop: `6px solid ${accent}`,
  },
]);
