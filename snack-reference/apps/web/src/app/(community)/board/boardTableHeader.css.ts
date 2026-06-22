import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

/** 데스크톱 목록 행(`board.css` `postRow`) `gridTemplateColumns`와 동기 */
export const boardDesktopGridCols =
  '56px 72px minmax(240px,2fr) minmax(220px,2fr) 72px 88px minmax(120px,1fr)';

export const boardTableHeaderNote = style({
  textAlign: 'right',
});

export const boardTableHeaderActions = style({
  display: 'none',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 8,
  minWidth: 0,
  '@media': {
    [media.tablet]: {
      display: 'flex',
    },
  },
});

export const actionHeaderSlot = style({
  flexShrink: 0,
  minWidth: 40,
  textAlign: 'center',
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '18px',
  color: vars.color.primary700,
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      lineHeight: '22px',
    },
  },
});

export const actionHeaderSlotHidden = style([
  actionHeaderSlot,
  {
    visibility: 'hidden',
    pointerEvents: 'none',
  },
]);

export const boardTableHeader = style({
  display: 'none',
  flexShrink: 0,
  marginTop: 16,
  padding: '14px 20px',
  borderRadius: 16,
  backgroundColor: vars.color.white,
  boxSizing: 'border-box',
  border: `1px solid ${vars.color.line200}`,
  gridTemplateColumns: boardDesktopGridCols,
  gap: 16,
  alignItems: 'center',
  fontSize: 14,
  fontWeight: 700,
  color: vars.color.primary700,
  '@media': {
    [media.tablet]: {
      display: 'grid',
      marginTop: 20,
    },
    [media.desktop]: {
      marginTop: 32,
      padding: '18px 28px',
      gap: 20,
      fontSize: 16,
      lineHeight: '22px',
      borderRadius: 18,
    },
  },
});
