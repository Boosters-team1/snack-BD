import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

export const root = style({
  position: 'fixed',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  maxWidth: 1200,
  minHeight: 64,
  top: 76,
  left: 24,
  right: 24,
  margin: '0 auto',
  padding: '16px',
  fontSize: 14,
  lineHeight: 1.4,
  color: vars.color.white,
  fontWeight: 700,
  backgroundColor: vars.color.primaryOrange400,
  borderRadius: 4,
  boxShadow: vars.shadow.header,
  transition: 'opacity 0.5s, transform 0.5s',
  zIndex: vars.zIndex.toast,
  '@media': {
    [media.tablet]: {
      top: 120,
      minHeight: 80,
      padding: '16px 40px',
      fontSize: 20,
      lineHeight: 1.25,
    },
  },
});

export const visible = style({
  opacity: 1,
  transform: 'translateY(0)',
});

export const hidden = style({
  opacity: 0,
  transform: 'translateY(25%)',
  pointerEvents: 'none',
});
