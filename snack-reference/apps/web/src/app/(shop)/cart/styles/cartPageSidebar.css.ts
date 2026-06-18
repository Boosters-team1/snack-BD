import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';
import { pretendard } from '@/styles/fonts';
import { baseButton } from './cartPageShared.css';

const baseSidebarBtn = style([
  baseButton,
  {
    display: 'block',
    width: '100%',
    padding: '14px 12px',
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 15,
    lineHeight: '20px',
    textAlign: 'center',
    textDecoration: 'none',
    minHeight: 48,
    '@media': {
      [media.tablet]: {
        flex: 1,
        width: 'auto',
        padding: '17px 16px',
        fontSize: 16,
        lineHeight: '22px',
        minHeight: 56,
      },
      [media.desktop]: {
        flex: 'none',
        width: '100%',
      },
    },
  },
]);

export const bottomBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 10,
  marginTop: 16,
});

export const bottomGhostBtn = style([
  baseButton,
  {
    padding: '10px 16px',
    borderRadius: 8,
    border: `1px solid ${vars.color.primary200}`,
    backgroundColor: vars.color.primary100,
    fontSize: 13,
    fontWeight: 600,
    color: vars.color.primary700,
    ':disabled': { opacity: 0.45, cursor: 'not-allowed' },
  },
]);

export const sidebarCard = style({
  backgroundColor: vars.color.white,
  borderRadius: 10,
  border: `1px solid ${vars.color.primary200}`,
  padding: '20px 16px',
  boxSizing: 'border-box',
  '@media': { [media.tablet]: { padding: '28px 24px' } },
});

export const summaryRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 12,
  fontSize: 14,
  color: vars.color.primary700,
  fontFamily: pretendard,
  fontWeight: 500,
  '@media': { [media.tablet]: { marginBottom: 16, fontSize: 15 } },
});

export const summaryLabel = style({ flexShrink: 0 });
export const summaryValue = style({ fontWeight: 600, color: vars.color.primary950, textAlign: 'right' });

export const summaryRowLast = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 16,
  paddingTop: 16,
  borderTop: `1px dashed ${vars.color.primary200}`,
  fontFamily: pretendard,
  '@media': { [media.tablet]: { marginTop: 20, paddingTop: 20 } },
});

export const summaryTotalLabel = style({ fontSize: 15, fontWeight: 700, color: vars.color.primary950 });
export const summaryTotalValue = style({
  fontSize: 18,
  fontWeight: 800,
  color: vars.color.primaryOrange400,
  textAlign: 'right',
  '@media': { [media.tablet]: { fontSize: 22 } },
});

export const summaryBudgetRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 12,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 700,
  color: vars.color.primary950,
  '@media': {
    [media.tablet]: { marginTop: 16, fontSize: 15 },
  },
});

export const summaryBudgetValue = style({
  fontWeight: 800,
  color: vars.color.primary950,
  textAlign: 'right',
});

export const sidebarActions = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  marginTop: 20,
  '@media': {
    [media.tablet]: { flexDirection: 'row', gap: 12, marginTop: 24 },
    [media.desktop]: { flexDirection: 'column', gap: 12 },
  },
});

export const btnContinue = style([
  baseSidebarBtn,
  {
    border: `1px solid ${vars.color.primary200}`,
    backgroundColor: vars.color.background500,
    color: vars.color.primaryOrange400,
  },
]);

export const btnPurchase = style([
  baseSidebarBtn,
  {
    backgroundColor: vars.color.primaryOrange400,
    color: vars.color.white,
    ':hover': {
      backgroundColor: `color-mix(in srgb, ${vars.color.primaryOrange400} 88%, black)`,
    },
  },
]);
