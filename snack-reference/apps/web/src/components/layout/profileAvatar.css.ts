import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';

export const root = style({
  width: 24,
  height: 24,
  backgroundColor: vars.color.primary100,
  padding: '6px 7.5px',
  borderRadius: vars.radius.full,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
});

export const letter = style({
  color: vars.color.primary950,
  fontSize: 10,
  letterSpacing: '-0.02em',
  fontWeight: 500,
});
