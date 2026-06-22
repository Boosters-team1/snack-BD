import { style } from '@vanilla-extract/css';
import { mobileOnly, tabletOnly } from '@/styles/mediaQueries';
import {
  BOARD_LIST_ROW_H_DESKTOP,
  BOARD_LIST_ROW_H_MOBILE,
  BOARD_LIST_ROW_H_TABLET,
} from '../boardList.constants';
import { boardDesktopGridCols } from '../boardTableHeader.css';
import { media, vars } from '@/styles/vars.css';

export const postRow = style({
  boxSizing: 'border-box',
  flexShrink: 0,
  borderBottom: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.background400,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
  height: BOARD_LIST_ROW_H_MOBILE,
  minHeight: BOARD_LIST_ROW_H_MOBILE,
  maxHeight: BOARD_LIST_ROW_H_MOBILE,
  padding: '10px 16px',
  overflow: 'hidden',
  transition: 'background-color 0.15s ease',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.background500,
    },
  },
  '@media': {
    [tabletOnly]: {
      height: BOARD_LIST_ROW_H_TABLET,
      minHeight: BOARD_LIST_ROW_H_TABLET,
      maxHeight: BOARD_LIST_ROW_H_TABLET,
      padding: '12px 20px',
    },
    [media.desktop]: {
      display: 'grid',
      gridTemplateColumns: boardDesktopGridCols,
      gap: 20,
      alignItems: 'center',
      height: BOARD_LIST_ROW_H_DESKTOP,
      minHeight: BOARD_LIST_ROW_H_DESKTOP,
      maxHeight: BOARD_LIST_ROW_H_DESKTOP,
      padding: '14px 28px',
    },
  },
});

export const postRowPlaceholder = style([
  postRow,
  {
    pointerEvents: 'none',
    visibility: 'hidden',
    borderBottom: 'none',
  },
]);

export const cellLink = style({
  display: 'block',
  minWidth: 0,
  textDecoration: 'none',
  color: 'inherit',
});

export const cellNo = style({
  display: 'none',
  textAlign: 'center',
  fontSize: 13,
  color: vars.color.primary600,
  minWidth: 0,
  overflow: 'hidden',
  '@media': {
    [media.desktop]: {
      display: 'block',
    },
  },
});

export const cellNoText = style({
  display: 'block',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const cellCategory = style({
  display: 'none',
  textAlign: 'center',
  flexShrink: 0,
  width: 68,
  '@media': {
    [media.desktop]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
});

export const cellTitle = style({
  flex: 1,
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      flex: 'unset',
    },
  },
});

export const cellPreview = style({
  display: 'none',
  minWidth: 0,
  '@media': {
    [media.desktop]: {
      display: 'block',
    },
  },
});

export const cellAuthor = style({
  display: 'none',
  minWidth: 0,
  fontSize: 13,
  color: vars.color.primary500,
  '@media': {
    [media.desktop]: {
      display: 'block',
    },
  },
});

export const cellDate = style({
  display: 'none',
  minWidth: 0,
  fontSize: 13,
  color: vars.color.primary500,
  whiteSpace: 'nowrap',
  '@media': {
    [media.desktop]: {
      display: 'block',
    },
  },
});

export const cellActions = style({
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 8,
});

export const metaText = style({
  fontSize: 13,
  lineHeight: '18px',
  color: vars.color.primary500,
  '@media': {
    [mobileOnly]: {
      display: 'none',
    },
  },
});

export const metaTextMobile = style({
  display: 'inline',
  fontSize: 12,
  lineHeight: '16px',
  color: vars.color.primary500,
  '@media': {
    [media.desktop]: {
      display: 'none',
    },
  },
});

export const cardTitleRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  minWidth: 0,
  marginBottom: 0,
  '@media': {
    [mobileOnly]: {
      marginBottom: 4,
    },
  },
});

export const cardTitleBlock = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
});

export const cardCategory = style({
  flexShrink: 0,
  display: 'inline-block',
  padding: '3px 8px',
  borderRadius: 100,
  backgroundColor: vars.color.background500,
  fontSize: 11,
  fontWeight: 600,
  lineHeight: '16px',
  color: vars.color.primaryOrange400,
});

export const cardCategoryMobile = style([
  cardCategory,
  {
    '@media': {
      [media.desktop]: {
        display: 'none',
      },
    },
  },
]);

export const cardTitle = style({
  margin: 0,
  flex: 1,
  minWidth: 0,
  fontSize: 15,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary950,
  overflow: 'hidden',
  wordBreak: 'break-word',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 1,
});

const previewLineClamp2 = {
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical' as const,
  overflow: 'hidden',
  wordBreak: 'break-word' as const,
};

export const cardPreview = style([
  {
    margin: 0,
    fontSize: 13,
    lineHeight: '18px',
    color: vars.color.primary600,
    whiteSpace: 'pre-line',
  },
  previewLineClamp2,
]);

export const cardPreviewMobile = style([
  {
    margin: 0,
    fontSize: 13,
    lineHeight: '18px',
    color: vars.color.primary600,
    whiteSpace: 'pre-line',
    '@media': {
      [media.desktop]: {
        display: 'none',
      },
    },
  },
  previewLineClamp2,
]);
