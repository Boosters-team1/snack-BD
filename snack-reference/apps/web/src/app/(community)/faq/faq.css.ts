import { style } from '@vanilla-extract/css';

import { media, vars } from '@/styles/vars.css';



export const title = style({
  margin: '0 0 8px',
  fontSize: 24,
  fontWeight: 700,
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: {
      fontSize: 28,
    },
  },
});

export const subtitleBold = style({
  margin: '0 0 4px',
  fontSize: 16,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const subtitleMuted = style({
  margin: '0 0 24px',
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary600,
});

export const searchWrap = style({
  position: 'relative',
  marginBottom: 24,
});

export const searchInput = style({
  width: '100%',
  boxSizing: 'border-box',
  padding: '14px 16px 14px 44px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  fontSize: 15,
  fontFamily: 'inherit',
  color: vars.color.primary950,
  outline: 'none',
  selectors: {
    '&:focus': {
      borderColor: vars.color.primaryOrange400,
      boxShadow: `0 0 0 1px ${vars.color.primaryOrange400}`,
    },
  },
});

export const hr = style({
  border: 'none',
  borderTop: `1px solid ${vars.color.line200}`,
  margin: '0 0 8px',
});

export const list = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
});

export const itemRow = style({
  margin: 0,
});

export const toggle = style({
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  padding: '18px 0',
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  textAlign: 'left',
  fontFamily: 'inherit',
});

export const questionText = style({
  flex: 1,
  fontSize: 15,
  fontWeight: 600,
  lineHeight: '22px',
  color: vars.color.primary950,
});

export const chevron = style({
  flexShrink: 0,
  color: vars.color.primary400,
  transition: 'transform 0.2s ease',
});

export const chevronOpen = style({
  transform: 'rotate(180deg)',
});

export const answer = style({
  margin: '0 0 8px',
  padding: '0 0 12px',
  fontSize: 14,
  lineHeight: '22px',
  color: vars.color.primary700,
  whiteSpace: 'pre-wrap',
});

export const itemHr = style({
  border: 'none',
  borderTop: `1px solid ${vars.color.line200}`,
  margin: 0,
});

export const empty = style({
  padding: '32px 0',
  textAlign: 'center',
  color: vars.color.primary600,
});

export const message = style({
  padding: '24px 0',
  textAlign: 'center',
  color: vars.color.primary600,
});

export const errorText = style({
  padding: '24px 0',
  textAlign: 'center',
  color: vars.color.error500,
});

export {communityPage as page} from '../_shared/communityPage.css';