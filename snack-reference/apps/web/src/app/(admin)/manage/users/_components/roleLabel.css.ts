import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

const roleBadgeBase = style({
  flexShrink: 0,
  padding: '2px 8px',
  borderRadius: 6,
  fontSize: 12,
  lineHeight: '16px',
  fontWeight: 600,
  letterSpacing: '-0.02em',
});

export const roleBadgeAdmin = style([
  roleBadgeBase,
  {
    color: vars.color.primaryOrange400,
    backgroundColor: vars.color.background500,
  },
]);

export const roleBadgeUser = style([
  roleBadgeBase,
  {
    color: vars.color.primary600,
    backgroundColor: vars.color.primary100,
  },
]);

export const roleAdmin = style({
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.primaryOrange400,
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      lineHeight: '24px',
    },
  },
});

export const roleUser = style({
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.primary500,
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      lineHeight: '24px',
    },
  },
});
