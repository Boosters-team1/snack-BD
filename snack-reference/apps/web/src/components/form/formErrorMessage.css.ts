import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';

export const text = style({
  margin: 0,
  fontSize: 14,
  lineHeight: '17px',
  letterSpacing: '-0.02em',
  color: vars.color.error500,
});
