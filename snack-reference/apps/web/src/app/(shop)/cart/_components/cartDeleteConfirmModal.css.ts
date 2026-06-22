import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { media, vars } from '@/styles/vars.css';

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 250,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 12,
  boxSizing: 'border-box',
});

export const backdrop = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.45)',
});

export const dialog = style({
  position: 'relative',
  zIndex: 1,
  width: 'min(340px, 100%)',
  pointerEvents: 'auto',
  '@media': {
    [media.tablet]: {
      width: 'min(400px, 100%)',
    },
  },
});

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: vars.color.white,
  borderRadius: 16,
  boxShadow: '0 0 40px rgba(0,0,0,0.1)',
  overflow: 'hidden',
  fontFamily: pretendard,
  '@media': {
    [media.desktop]: {
      borderRadius: 20,
    },
  },
});

export const header = style({
  padding: '20px 24px 0',
  flexShrink: 0,
  '@media': {
    [media.desktop]: { padding: '28px 28px 0' },
  },
});

export const title = style({
  margin: 0,
  fontSize: 18,
  fontWeight: 700,
  lineHeight: '22px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: { fontSize: 20, lineHeight: '26px' },
  },
});

export const body = style({
  padding: '16px 24px 24px',
  '@media': {
    [media.desktop]: { padding: '16px 28px 28px' },
  },
});

export const message = style({
  margin: 0,
  fontSize: 16,
  fontWeight: 500,
  lineHeight: '24px',
  color: vars.color.primary700,
  whiteSpace: 'pre-line',
});

export const footer = style({
  display: 'flex',
  gap: 12,
  padding: '0 24px 24px',
  flexShrink: 0,
  '@media': {
    [media.desktop]: { gap: 16, padding: '0 28px 28px' },
  },
});

export const btnCancel = style({
  flex: 1,
  minHeight: 52,
  borderRadius: 10,
  border: 'none',
  backgroundColor: vars.color.background500,
  color: vars.color.primaryOrange400,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
  '@media': {
    [media.desktop]: { minHeight: 56 },
  },
});

export const btnDanger = style({
  flex: 1,
  minHeight: 52,
  borderRadius: 10,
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
    [media.desktop]: { minHeight: 56 },
  },
});
