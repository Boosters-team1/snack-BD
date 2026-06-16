import { style } from '@vanilla-extract/css';
import { belowAppDesktop } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

const tabUnderlineActive = `3px solid ${vars.color.primaryOrange400}`;

export const shell = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  flex: 1,
  minHeight: 0,
  boxSizing: 'border-box',
  padding: '0 16px 24px',
  '@media': {
    [belowAppDesktop]: {
      flex: 1,
      minHeight: 0,
      height: '100%',
    },
    [media.tablet]: {
      padding: '0 24px 32px',
    },
    [media.desktop]: {
      padding: '0 120px 40px',
      flex: 1,
      minHeight: 0,
      overflow: 'hidden',
    },
  },
});

export const subNavTabs = style({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'flex-start',
  alignItems: 'stretch',
  width: '100%',
  flexShrink: 0,
  borderBottom: `1px solid ${vars.color.primary200}`,
});

export const tabBtn = style({
  flex: '0 0 auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  minWidth: 120,
  padding: '16px 20px 14px',
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: 15,
  lineHeight: '20px',
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: vars.color.primary400,
  borderBottom: '3px solid transparent',
  marginBottom: -1,
  '@media': {
    [media.tablet]: {
      fontSize: 16,
      lineHeight: '22px',
      minWidth: 132,
      padding: '18px 24px 16px',
    },
    [media.desktop]: {
      minWidth: 140,
      padding: '20px 32px 18px',
      fontSize: 17,
      lineHeight: '24px',
    },
  },
});

export const tabBtnActive = style({
  color: vars.color.primaryOrange400,
  fontWeight: 700,
  borderBottom: tabUnderlineActive,
});

export const mainCol = style({
  flex: 1,
  minWidth: 0,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  paddingTop: 20,
  boxSizing: 'border-box',
  '@media': {
    [belowAppDesktop]: {
      flex: 1,
      minHeight: 0,
    },
    [media.tablet]: {
      paddingTop: 24,
    },
    [media.desktop]: {
      paddingTop: 32,
    },
  },
});
