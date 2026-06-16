import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

const pretendard = `'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif`;

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 250,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 12,
  boxSizing: 'border-box',
});

export const backdrop = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.45)',
});

export const dialog = style({
  position: 'relative',
  zIndex: 1,
  width: 'min(375px, 100%)',
  maxHeight: 'calc(100vh - 24px)',
  display: 'flex',
  flexDirection: 'column',
  pointerEvents: 'auto',
  '@media': {
    [media.tablet]: {
      width: 'min(560px, 100%)',
    },
    [media.desktop]: {
      width: 'min(600px, 100%)',
      maxHeight: 'min(976px, calc(100vh - 48px))',
    },
  },
});

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  maxHeight: 'inherit',
  backgroundColor: vars.color.white,
  borderRadius: 16,
  boxShadow: '0 0 40px rgba(0,0,0,0.1)',
  overflow: 'hidden',
  fontFamily: pretendard,
  '@media': {
    [media.desktop]: {
      borderRadius: 20,
    },
  },
});

export const header = style({
  padding: '20px 24px 0',
  flexShrink: 0,
  '@media': {
    [media.desktop]: { padding: '40px 60px 0' },
  },
});

export const title = style({
  margin: 0,
  fontSize: 18,
  fontWeight: 700,
  lineHeight: '22px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: { fontSize: 20, lineHeight: '26px' },
  },
});

export const body = style({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  padding: '20px 24px 24px',
  '@media': {
    [media.desktop]: { padding: '32px 60px 36px' },
  },
});

export const stateBlock = style({
  padding: '24px',
});

export const stateMessage = style({
  margin: '32px 24px',
  textAlign: 'center',
  fontSize: 15,
  color: vars.color.primary600,
});

export const fieldLabel = style({
  margin: '0 0 10px',
  fontSize: 16,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary950,
});

export const requesterInput = style({
  width: '100%',
  boxSizing: 'border-box',
  padding: '14px 16px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.background500,
  fontSize: 16,
  lineHeight: '20px',
  color: vars.color.primary950,
  marginBottom: 24,
});

export const itemsHeader = style({
  marginBottom: 12,
});

export const itemsBox = style({
  borderRadius: 8,
  border: `1px solid ${vars.color.primaryOrange300}`,
  boxShadow: '0 0 10px rgba(0,0,0,0.08)',
  padding: '20px 20px 24px',
  marginBottom: 24,
});

export const itemsScroll = style({
  maxHeight: 180,
  overflowY: 'auto',
  marginBottom: 16,
});

export const itemRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  padding: '16px 8px',
  borderBottom: `1px solid ${vars.color.primary100}`,
  ':last-child': { borderBottom: 'none' },
});

export const itemLeft = style({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  minWidth: 0,
  flex: 1,
});

export const itemThumb = style({
  position: 'relative',
  width: 40,
  height: 40,
  flexShrink: 0,
});

export const itemInfo = style({
  minWidth: 0,
});

export const itemName = style({
  margin: 0,
  fontSize: 14,
  fontWeight: 500,
  lineHeight: '18px',
  color: vars.color.primary950,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const itemPrice = style({
  margin: '4px 0 0',
  fontSize: 14,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const itemQty = style({
  margin: 0,
  fontSize: 13,
  fontWeight: 700,
  color: vars.color.primary500,
  whiteSpace: 'nowrap',
});

export const itemSubtotal = style({
  margin: '4px 0 0',
  fontSize: 16,
  fontWeight: 800,
  color: vars.color.primary700,
  whiteSpace: 'nowrap',
  textAlign: 'right',
});

export const summaryHighlight = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '8px 8px 0',
  borderTop: `1px solid ${vars.color.primary100}`,
});

export const summaryHighlightLabel = style({
  fontSize: 16,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const summaryHighlightValue = style({
  fontSize: 24,
  fontWeight: 800,
  color: vars.color.primaryOrange400,
});

export const budgetRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingBottom: 24,
  marginBottom: 24,
  borderBottom: `1px solid ${vars.color.primary100}`,
});

export const summaryTotalLabel = style({
  fontSize: 18,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const budgetValue = style({
  fontSize: 24,
  fontWeight: 800,
  color: vars.color.primary950,
});

export const budgetValueError = style({
  fontSize: 24,
  fontWeight: 800,
  color: vars.color.error500,
});

export const textarea = style({
  width: '100%',
  boxSizing: 'border-box',
  minHeight: 140,
  padding: '20px 24px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary200}`,
  resize: 'vertical',
  fontFamily: pretendard,
  fontSize: 16,
  lineHeight: '26px',
  color: vars.color.primary950,
  '::placeholder': {
    color: '#929292',
  },
});

export const footer = style({
  display: 'flex',
  gap: 20,
  padding: '0 24px 24px',
  flexShrink: 0,
  '@media': {
    [media.desktop]: { padding: '0 60px 40px' },
  },
});

export const btnCancel = style({
  flex: 1,
  minHeight: 64,
  borderRadius: 8,
  border: 'none',
  backgroundColor: vars.color.background500,
  color: vars.color.primaryOrange400,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
});

export const btnConfirm = style({
  flex: 1,
  minHeight: 64,
  borderRadius: 8,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
  ':disabled': { opacity: 0.5, cursor: 'not-allowed' },
});
