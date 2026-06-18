import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';

export const deleteIconBtn = style({
  display: 'inline-flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 40,
  padding: '4px 6px',
  borderRadius: 12,
  border: 'none',
  backgroundColor: 'transparent',
  color: vars.color.primary700,
  cursor: 'pointer',
  lineHeight: 1,
  fontFamily: 'inherit',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.background500,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.55,
    },
  },
});

export const deleteIcon = style({
  fontSize: 16,
  lineHeight: 1,
});

export const commentStat = style({
  display: 'inline-flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
  minWidth: 40,
  padding: '4px 6px',
  borderRadius: 12,
  border: 'none',
  backgroundColor: 'transparent',
  fontSize: 13,
  fontWeight: 600,
  color: vars.color.primary700,
  lineHeight: 1,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      textDecoration: 'none',
      color: vars.color.primary700,
    },
    '&:visited': {
      textDecoration: 'none',
      color: vars.color.primary700,
    },
    '&:active': {
      textDecoration: 'none',
      color: vars.color.primary700,
    },
  },
});

export const commentStatStatic = style([
  commentStat,
  {
    cursor: 'default',
    pointerEvents: 'none',
  },
]);

export const commentStatIcon = style({
  fontSize: 16,
  lineHeight: 1,
  textDecoration: 'none',
});

export const commentStatCount = style({
  textDecoration: 'none',
});

export const writeBtn = style({
  flexShrink: 0,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '10px 18px',
  borderRadius: 100,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontSize: 14,
  fontWeight: 700,
  textDecoration: 'none',
  fontFamily: 'inherit',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      opacity: 0.9,
    },
  },
});

export const likeBtn = style({
  display: 'inline-flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
  minWidth: 52,
  padding: '8px 10px',
  borderRadius: 12,
  border: 'none',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  fontFamily: 'inherit',
  color: vars.color.primary700,
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: vars.color.background500,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.55,
    },
  },
});

export const likeBtnSm = style({
  minWidth: 40,
  padding: '4px 6px',
  gap: 2,
});

export const likeBtnActive = style({
  backgroundColor: vars.color.background500,
  color: vars.color.primaryOrange400,
  fontWeight: 700,
});

export const likeIcon = style({
  fontSize: 18,
  lineHeight: 1,
});

export const likeCount = style({
  fontSize: 13,
  fontWeight: 600,
  lineHeight: 1,
});
