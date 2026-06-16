import { style } from '@vanilla-extract/css';
import {
  cartDesktopLayoutGap,
  cartDesktopMainW,
  cartDesktopSideW,
} from '../cartPage.constants';
import { media, vars } from '@/styles/vars.css';
import { pretendard } from '@/styles/fonts';

export const page = style({
  width: '100%',
  boxSizing: 'border-box',
  padding: '20px 12px 40px',
  '@media': {
    [media.tablet]: { padding: '28px 24px 56px' },
    [media.desktop]: { padding: '40px 120px 64px' },
  },
});

export const pageTitle = style({
  margin: '0 0 16px',
  textAlign: 'left',
  fontFamily: pretendard,
  fontSize: 20,
  fontWeight: 700,
  lineHeight: '26px',
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  '@media': {
    [media.tablet]: { margin: '0 0 24px', fontSize: 24, lineHeight: '30px' },
    [media.desktop]: { fontSize: 26, lineHeight: '34px', marginBottom: 28 },
  },
});

export const layout = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
  '@media': {
    [media.tablet]: { gap: 24 },
    [media.desktop]: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: cartDesktopLayoutGap,
      width: cartDesktopMainW + cartDesktopLayoutGap + cartDesktopSideW,
      maxWidth: '100%',
    },
  },
});

export const mainCol = style({
  flex: 1,
  minWidth: 0,
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
});

export const sidebar = style({
  width: '100%',
  flexShrink: 0,
  '@media': {
    [media.desktop]: { width: cartDesktopSideW },
  },
});

export const empty = style({
  padding: '60px 16px',
  textAlign: 'center',
  fontSize: 15,
  color: vars.color.primary500,
  fontFamily: pretendard,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 16,
  backgroundColor: vars.color.white,
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  '@media': {
    [media.tablet]: { padding: '80px 24px' },
    [media.desktop]: { padding: '120px 40px', fontSize: 16 },
  },
});

export const emptyLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '12px 24px',
  borderRadius: 8,
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontWeight: 700,
  textDecoration: 'none',
  fontSize: 14,
  transition: 'background-color 0.2s',
  ':hover': {
    backgroundColor: `color-mix(in srgb, ${vars.color.primaryOrange400} 88%, black)`,
  },
});

export const errorText = style({
  padding: '40px 16px',
  textAlign: 'center',
  color: vars.color.error500,
  fontSize: 15,
  fontFamily: pretendard,
});
