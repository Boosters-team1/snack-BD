import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';

export const baseButton = style({
  fontFamily: pretendard,
  border: 'none',
  cursor: 'pointer',
  boxSizing: 'border-box',
  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});
