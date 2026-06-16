import { style } from '@vanilla-extract/css';
import { belowAppDesktop } from '@/styles/mediaQueries';

export const button = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  padding: 0,
  margin: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

export const icon = style({
  width: 20,
  height: 20,
  color: '#1F2937',
  '@media': {
    [belowAppDesktop]: {
      width: 22,
      height: 22,
    },
  },
});
