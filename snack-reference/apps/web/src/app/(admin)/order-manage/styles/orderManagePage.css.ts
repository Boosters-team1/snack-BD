import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { mobileOnly } from '@/styles/mediaQueries';
import {
  
  listPageTitle,
  listSortSelect,
  listToolbar,
} from '@/styles/listPage.css';
import { vars } from '@/styles/vars.css';



export const toolbar = style([
  listToolbar,
  {
    '@media': {
      [mobileOnly]: {
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: 12,
      },
    },
  },
]);

export const pageTitle = style([listPageTitle]);

export const toolbarRight = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 10,
  '@media': {
    [mobileOnly]: {
      width: '100%',
      flexDirection: 'column',
      alignItems: 'stretch',
      gap: 8,
    },
  },
});

export const dateFilterRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 8,
  '@media': {
    [mobileOnly]: {
      width: '100%',
      flexWrap: 'nowrap',
    },
  },
});

export const sortSelect = style([
  listSortSelect,
  {
    '@media': {
      [mobileOnly]: {
        alignSelf: 'flex-end',
      },
    },
  },
]);

export const dateInput = style({
  fontFamily: pretendard,
  fontSize: 14,
  padding: '8px 10px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  color: vars.color.primary950,
  '@media': {
    [mobileOnly]: {
      flex: '1 1 0',
      minWidth: 0,
      maxWidth: 'none',
      padding: '8px 6px',
    },
  },
});

export const dateSep = style({
  fontSize: 14,
  color: vars.color.primary500,
});

export const batchBar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  marginTop: 16,
  padding: '14px 16px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  flexWrap: 'wrap',
});

export const batchBarSummary = style({
  fontFamily: pretendard,
  fontSize: 15,
  fontWeight: 600,
  color: vars.color.primary950,
});

export const batchBarActions = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 8,
  flexWrap: 'wrap',
});

const checkboxCheckSvg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 10' fill='none'%3E%3Cpath d='M1 5.5L4.5 9L11 1' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;

export const batchPayBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '12px 20px',
  borderRadius: 8,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontFamily: pretendard,
  fontSize: 15,
  fontWeight: 600,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  ':disabled': { opacity: 0.5, cursor: 'not-allowed' },
});

export const batchCancelBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '12px 20px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary300}`,
  backgroundColor: vars.color.white,
  color: vars.color.primary700,
  fontFamily: pretendard,
  fontSize: 15,
  fontWeight: 600,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  ':disabled': { opacity: 0.5, cursor: 'not-allowed' },
});

export const rowCheckbox = style({
  appearance: 'none',
  WebkitAppearance: 'none',
  width: 18,
  height: 18,
  border: `1px solid ${vars.color.primary300}`,
  borderRadius: 4,
  backgroundColor: vars.color.white,
  cursor: 'pointer',
  outline: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '11px 9px',
  selectors: {
    '&:checked': {
      backgroundColor: vars.color.primaryOrange400,
      borderColor: vars.color.primaryOrange400,
      backgroundImage: checkboxCheckSvg,
    },
    '&:disabled': { opacity: 0.5, cursor: 'not-allowed' },
  },
});

export {listPage as page} from '@/styles/listPage.css';