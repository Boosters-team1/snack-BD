import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';

export const menuWrap = style({
  position: 'relative',
  flexShrink: 0,
});

export const menuBtn = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 32,
  height: 32,
  padding: 0,
  border: 'none',
  borderRadius: 8,
  background: 'transparent',
  fontFamily: 'inherit',
  fontSize: 20,
  lineHeight: 1,
  fontWeight: 700,
  color: vars.color.primary500,
  cursor: 'pointer',
});

export const menuDropdown = style({
  position: 'absolute',
  top: '100%',
  right: 0,
  zIndex: 20,
  marginTop: 4,
  minWidth: 140,
  padding: '8px 0',
  borderRadius: 12,
  backgroundColor: vars.color.white,
  boxShadow: vars.shadow.card,
  border: `1px solid ${vars.color.primary200}`,
});

export const menuItem = style({
  display: 'block',
  width: '100%',
  padding: '12px 16px',
  border: 'none',
  background: 'transparent',
  fontFamily: 'inherit',
  fontSize: 15,
  lineHeight: '20px',
  fontWeight: 500,
  color: vars.color.primary950,
  textAlign: 'left',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.primary100,
    },
  },
});
