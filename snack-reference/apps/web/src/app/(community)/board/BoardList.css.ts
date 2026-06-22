import { style } from '@vanilla-extract/css';
import { listSortSelect } from '@/styles/listPage.css';
import { media, vars } from '@/styles/vars.css';

export const pageTitleRow = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  width: '100%',
  flexShrink: 0,
});

export const chipScroll = style({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'nowrap',
  alignItems: 'center',
  gap: 8,
  width: '100%',
  minWidth: 0,
  overflowX: 'auto',
  WebkitOverflowScrolling: 'touch',
  scrollbarWidth: 'none',
  selectors: {
    '&::-webkit-scrollbar': {
      display: 'none',
    },
  },
});

export const filterChip = style({
  flexShrink: 0,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '8px 14px',
  borderRadius: 100,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  fontSize: 13,
  fontWeight: 600,
  lineHeight: '18px',
  color: vars.color.primary700,
  fontFamily: 'inherit',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  transition: 'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease',
  selectors: {
    '&:hover': {
      borderColor: vars.color.primaryOrange400,
      color: vars.color.primaryOrange400,
    },
  },
  '@media': {
    [media.desktop]: {
      padding: '10px 18px',
      fontSize: 14,
      lineHeight: '20px',
    },
  },
});

export const filterChipActive = style({
  borderColor: vars.color.primaryOrange400,
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  selectors: {
    '&:hover': {
      borderColor: vars.color.primaryOrange400,
      color: vars.color.white,
      opacity: 0.92,
    },
  },
});

export const boardToolbar = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-end',
  flexWrap: 'wrap',
  gap: 10,
  width: '100%',
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      gap: 12,
    },
  },
});

const boardToolbarControlH = 40;

export const boardSearchWrap = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  flex: '1 1 auto',
  width: '100%',
  maxWidth: 320,
  minWidth: 0,
  height: boardToolbarControlH,
  minHeight: boardToolbarControlH,
  maxHeight: boardToolbarControlH,
  padding: '0 12px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      maxWidth: 400,
    },
    [media.desktop]: {
      maxWidth: 440,
    },
  },
});

export const boardSearchIcon = style({
  flexShrink: 0,
  fontSize: 16,
  lineHeight: 1,
  color: vars.color.primary500,
});

export const boardSearchInput = style({
  flex: 1,
  minWidth: 0,
  border: 'none',
  outline: 'none',
  background: 'transparent',
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary950,
  fontFamily: 'inherit',
  selectors: {
    '&::placeholder': {
      color: vars.color.primary500,
    },
  },
});

export const searchBtn = style({
  flexShrink: 0,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  height: boardToolbarControlH,
  minHeight: boardToolbarControlH,
  maxHeight: boardToolbarControlH,
  padding: '0 14px',
  borderRadius: 8,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '20px',
  fontFamily: 'inherit',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      opacity: 0.9,
    },
  },
});

export const boardSortSelect = style([
  listSortSelect,
  {
    boxSizing: 'border-box',
    height: boardToolbarControlH,
    minHeight: boardToolbarControlH,
    padding: '9px 36px 9px 14px',
    lineHeight: '20px',
    minWidth: 132,
  },
]);
