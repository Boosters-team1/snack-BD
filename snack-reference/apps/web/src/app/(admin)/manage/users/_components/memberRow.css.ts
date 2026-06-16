import { style } from '@vanilla-extract/css';
import { tabletOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

/** 행·목록 높이 동기 — `manageUsers.css`의 `memberList`에서 import */
export const USERS_LIST_ROW_H_MOBILE = 96;
export const USERS_LIST_ROW_H_TABLET = 120;
export const USERS_LIST_BODY_H_MOBILE = USERS_LIST_ROW_H_MOBILE * 6;
export const USERS_LIST_BODY_H_TABLET = USERS_LIST_ROW_H_TABLET * 6;

export const desktopGridCols =
  'minmax(140px,1.25fr) minmax(200px,2fr) 120px minmax(220px,1fr)';

export const memberRow = style({
  boxSizing: 'border-box',
  flexShrink: 0,
  borderBottom: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.background400,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
  height: USERS_LIST_ROW_H_MOBILE,
  minHeight: USERS_LIST_ROW_H_MOBILE,
  padding: 0,
  '@media': {
    [tabletOnly]: {
      height: USERS_LIST_ROW_H_TABLET,
      minHeight: USERS_LIST_ROW_H_TABLET,
    },
    [media.desktop]: {
      display: 'grid',
      gridTemplateColumns: desktopGridCols,
      gap: 22,
      alignItems: 'center',
      padding: '20px 28px',
      minHeight: 88,
      height: 'auto',
    },
  },
});

export const memberRowPlaceholder = style([
  memberRow,
  {
    pointerEvents: 'none',
    visibility: 'hidden',
    borderBottom: 'none',
  },
]);

export const cellIdentity = style({
  display: 'flex',
  flex: 1,
  gap: 12,
  minWidth: 0,
  alignItems: 'center',
  '@media': {
    [media.desktop]: {
      flex: 'unset',
    },
  },
});

export const identityText = style({
  minWidth: 0,
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
});

export const cellEmail = style({
  display: 'none',
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      display: 'block',
    },
  },
});

export const cellRole = style({
  display: 'none',
  '@media': {
    [media.desktop]: {
      display: 'block',
    },
  },
});

export const cellActions = style({
  flexShrink: 0,
  display: 'flex',
  justifyContent: 'flex-end',
});

export const actionsMobile = style({
  '@media': {
    [media.desktop]: {
      display: 'none',
    },
  },
});

export const actionsDesktop = style({
  display: 'none',
  gap: 8,
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  '@media': {
    [media.desktop]: {
      display: 'flex',
      gap: 12,
    },
  },
});

export const roleBadgeInline = style({
  '@media': {
    [media.desktop]: {
      display: 'none',
    },
  },
});

export const emailInLead = style({
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary700,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  '@media': {
    [media.desktop]: {
      display: 'none',
    },
  },
});

export const avatar = style({
  width: 40,
  height: 40,
  borderRadius: '50%',
  backgroundColor: vars.color.primary100,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 14,
  fontWeight: 700,
  color: vars.color.primary950,
  flexShrink: 0,
  '@media': {
    [media.desktop]: {
      width: 48,
      height: 48,
      fontSize: 17,
    },
  },
});

export const nameCell = style({
  fontWeight: 700,
  fontSize: 15,
  color: vars.color.primary950,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  '@media': {
    [media.desktop]: {
      fontSize: 18,
      lineHeight: '26px',
    },
  },
});

export const nameRoleRow = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
  minWidth: 0,
});

export const emailCell = style({
  fontSize: 14,
  color: vars.color.primary700,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  '@media': {
    [media.desktop]: {
      fontSize: 16,
      lineHeight: '24px',
    },
  },
});
