import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';

export const wrap = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  gap: 4,
});

export const row = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  minHeight: 56,
  padding: '8px 4px',
  gap: 5,
  borderBottomWidth: 1,
  borderBottomStyle: 'solid',
  borderColor: vars.color.primary600,
});

export const rowError = style({
  borderColor: vars.color.error500,
});

export const rowPassword = style([
  row,
  {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    minHeight: 56,
    paddingRight: 4,
  },
]);

export const label = style({
  position: 'absolute',
  left: 4,
  top: 8,
  fontSize: 12,
  lineHeight: '15px',
  letterSpacing: '-0.02em',
  color: vars.color.primary600,
  transition: 'opacity 0.3s, transform 0.3s',
});

export const labelFloating = style({
  opacity: 1,
  transform: 'translateY(0)',
});

export const labelHidden = style({
  opacity: 0,
  transform: 'translateY(12px)',
});

export const input = style({
  zIndex: 1,
  width: '100%',
  border: 'none',
  outline: 'none',
  fontSize: 16,
  lineHeight: '20px',
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  background: 'transparent',
  selectors: {
    '&::placeholder': {
      color: vars.color.primary500,
      fontSize: 16,
      letterSpacing: '-0.02em',
    },
  },
});

export const inputPasswordMasked = style({
  letterSpacing: '0.25em',
});

export const inner = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  width: '100%',
  gap: 5,
});

export const toggle = style({
  marginTop: 24,
  cursor: 'pointer',
  flexShrink: 0,
  opacity: 0,
  transition: 'opacity 0.3s',
});

export const toggleVisible = style({
  opacity: 1,
});

export const errText = style({
  margin: 0,
  fontSize: 12,
  lineHeight: '15px',
  color: vars.color.error500,
});
