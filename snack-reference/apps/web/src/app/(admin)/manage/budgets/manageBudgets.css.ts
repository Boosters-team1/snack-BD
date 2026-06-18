import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { media, vars } from '@/styles/vars.css';

export const formWrap = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  minHeight: 0,
});

export const formCol = style({
  width: '100%',
  maxWidth: 480,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: 32,
  '@media': {
    [media.tablet]: {
      maxWidth: 520,
      gap: 40,
    },
    [media.desktop]: {
      maxWidth: 560,
      gap: 48,
    },
  },
});

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 24,
  width: '100%',
  '@media': {
    [media.tablet]: { gap: 28 },
    [media.desktop]: { gap: 32 },
  },
});

export const field = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  width: '100%',
});

export const label = style({
  fontSize: 14,
  fontWeight: 600,
  lineHeight: '20px',
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  '@media': {
    [media.tablet]: { fontSize: 15, lineHeight: '22px' },
    [media.desktop]: { fontSize: 16, lineHeight: '24px' },
  },
});

export const input = style({
  width: '100%',
  boxSizing: 'border-box',
  minHeight: 52,
  padding: '14px 16px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 500,
  lineHeight: '24px',
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  outline: 'none',
  selectors: {
    '&::placeholder': {
      color: vars.color.primary300,
      fontWeight: 400,
    },
    '&:focus': {
      borderColor: vars.color.primaryOrange400,
    },
    '&:disabled': {
      backgroundColor: vars.color.primary100,
      color: vars.color.primary400,
    },
  },
  '@media': {
    [media.tablet]: {
      minHeight: 56,
      padding: '15px 18px',
      borderRadius: 14,
      fontSize: 17,
    },
    [media.desktop]: {
      minHeight: 58,
      padding: '16px 20px',
      fontSize: 18,
      lineHeight: '26px',
    },
  },
});

export const submitBtn = style({
  appearance: 'none',
  border: 'none',
  width: '100%',
  minHeight: 52,
  marginTop: 8,
  borderRadius: 12,
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  lineHeight: '24px',
  letterSpacing: '-0.02em',
  cursor: 'pointer',
  selectors: {
    '&:disabled': {
      backgroundColor: vars.color.primary100,
      color: vars.color.primary400,
      cursor: 'default',
    },
  },
  '@media': {
    [media.tablet]: {
      minHeight: 56,
      borderRadius: 14,
      fontSize: 17,
      marginTop: 12,
    },
    [media.desktop]: {
      minHeight: 58,
      fontSize: 18,
      marginTop: 16,
    },
  },
});

export const loadingText = style({
  margin: 0,
  textAlign: 'center',
  fontSize: 14,
  color: vars.color.primary500,
  padding: '48px 0',
});

export const errorText = style({
  margin: 0,
  textAlign: 'center',
  fontSize: 14,
  color: vars.color.error500,
  padding: '48px 0',
});

export const hintText = style({
  margin: '0 0 16px',
  textAlign: 'center',
  fontSize: 14,
  lineHeight: 1.5,
  color: vars.color.primary500,
});
