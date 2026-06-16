import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

export const commentForm = style({
  padding: '12px 16px 16px',
  borderBottom: `1px solid ${vars.color.line200}`,
  flexShrink: 0,
  '@media': {
    [media.tablet]: {
      padding: '12px 20px 18px',
    },
    [media.desktop]: {
      padding: '14px 28px 20px',
    },
  },
});

export const commentTextarea = style({
  width: '100%',
  boxSizing: 'border-box',
  padding: '10px 12px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  fontSize: 14,
  lineHeight: '20px',
  fontFamily: 'inherit',
  color: vars.color.primary950,
  resize: 'vertical',
  minHeight: 96,
  selectors: {
    '&:focus': {
      outline: 'none',
      borderColor: vars.color.primaryOrange400,
    },
    '&:disabled': {
      opacity: 0.6,
    },
    '&::placeholder': {
      color: vars.color.primary500,
    },
  },
});

export const commentFormError = style({
  margin: '8px 0 0',
  fontSize: 13,
  color: vars.color.error500,
});

export const commentFormActions = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'stretch',
  gap: 8,
  marginTop: 12,
  width: '100%',
});

const commentFormBtnBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  flex: 1,
  minWidth: 0,
  width: '100%',
  minHeight: 48,
  padding: '0 14px',
  borderRadius: 100,
  fontSize: 13,
  fontWeight: 700,
  lineHeight: '18px',
  fontFamily: 'inherit',
  cursor: 'pointer',
  selectors: {
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.55,
    },
  },
} as const;

export const commentFormBtnCancel = style([
  commentFormBtnBase,
  {
    border: `1px solid ${vars.color.primary200}`,
    backgroundColor: vars.color.background400,
    color: vars.color.primary700,
    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: vars.color.background500,
      },
    },
  },
]);

export const commentFormBtnSubmit = style([
  commentFormBtnBase,
  {
    border: 'none',
    backgroundColor: vars.color.primaryOrange400,
    color: vars.color.white,
    selectors: {
      '&:hover:not(:disabled)': {
        opacity: 0.9,
      },
    },
  },
]);
