import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';

export const main = style({
  position: 'relative',
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  backgroundColor: vars.color.white,
});
