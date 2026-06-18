import { style } from '@vanilla-extract/css';
import {
  MOBILE_CARD_H,
  MOBILE_LIST_BODY_H,
  TABLET_LIST_BODY_H,
} from '@/styles/listPage.constants';
import { media, vars } from '@/styles/vars.css';

const lineDivider = `2px solid ${vars.color.line200}`;

export const mobileList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 0,
  minHeight: MOBILE_LIST_BODY_H,
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      minHeight: TABLET_LIST_BODY_H,
    },
    [media.desktop]: {
      display: 'none',
    },
  },
});

export const mobileCard = style({
  minHeight: MOBILE_CARD_H,
  height: MOBILE_CARD_H,
  boxSizing: 'border-box',
  padding: 0,
  borderBottom: lineDivider,
  display: 'flex',
  flexDirection: 'column',
});

export const mobileSummary = style({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '0 16px',
  minHeight: 0,
  '@media': {
    [media.tablet]: {
      gap: 16,
      padding: '0 24px',
    },
  },
});

export const mobileThumb = style({
  position: 'relative',
  width: 56,
  height: 56,
  flexShrink: 0,
  borderRadius: 8,
  overflow: 'hidden',
  backgroundColor: vars.color.white,
  border: `1px solid ${vars.color.line200}`,
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      width: 64,
      height: 64,
      borderRadius: 10,
    },
  },
});

export const mobileProductBlock = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 4,
});

export const mobileProductName = style({
  margin: 0,
  fontWeight: 700,
  fontSize: 15,
  lineHeight: '22px',
  color: vars.color.primary950,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  '@media': {
    [media.tablet]: {
      fontSize: 16,
      lineHeight: '24px',
    },
  },
});

export const mobileProductNameLink = style([
  mobileProductName,
  {
    display: 'block',
    textDecoration: 'none',
    color: 'inherit',
    ':hover': { textDecoration: 'underline' },
  },
]);

export const mobileCategory = style({
  margin: 0,
  fontSize: 13,
  lineHeight: '18px',
  color: vars.color.primary500,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const mobileCardDivider = style({
  border: 'none',
  borderTop: lineDivider,
  margin: '0 16px',
  flexShrink: 0,
  '@media': {
    [media.tablet]: {
      margin: '0 24px',
    },
  },
});

export const mobileDetails = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 8,
  padding: '0 16px',
  minHeight: 0,
  width: '100%',
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      gap: 10,
      padding: '0 24px',
    },
  },
});

export const mobileMetaRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  minWidth: 0,
  width: '100%',
});

export const mobileMetaLabel = style({
  fontSize: 13,
  lineHeight: '18px',
  color: vars.color.primary500,
  flexShrink: 0,
});

export const mobileMetaValue = style({
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary950,
  textAlign: 'right',
});

export const mobileMetaValueLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 6,
  minWidth: 0,
  maxWidth: '65%',
});

export const mobileLinkText = style({
  fontSize: 14,
  lineHeight: '20px',
  fontWeight: 700,
  color: vars.color.primary950,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  minWidth: 0,
});
