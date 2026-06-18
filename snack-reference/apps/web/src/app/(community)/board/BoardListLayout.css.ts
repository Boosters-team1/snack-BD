import { style } from '@vanilla-extract/css';
import { tabletOnly } from '@/styles/mediaQueries';
import {
  BOARD_LIST_BODY_H_DESKTOP,
  BOARD_LIST_BODY_H_MOBILE,
  BOARD_LIST_BODY_H_TABLET,
} from './boardList.constants';
import { media, vars } from '@/styles/vars.css';

export const contentGrow = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
});

export const listPanel = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

export const boardListArea = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  marginTop: 16,
  overflow: 'hidden',
  '@media': {
    [media.tablet]: {
      marginTop: 20,
    },
    [media.desktop]: {
      marginTop: 0,
      flex: '0 0 auto',
      overflow: 'visible',
    },
  },
});

export const postList = style({
  display: 'flex',
  flexDirection: 'column',
  flexShrink: 0,
  boxSizing: 'border-box',
  height: BOARD_LIST_BODY_H_MOBILE,
  minHeight: BOARD_LIST_BODY_H_MOBILE,
  maxHeight: BOARD_LIST_BODY_H_MOBILE,
  overflow: 'hidden',
  '@media': {
    [tabletOnly]: {
      height: BOARD_LIST_BODY_H_TABLET,
      minHeight: BOARD_LIST_BODY_H_TABLET,
      maxHeight: BOARD_LIST_BODY_H_TABLET,
    },
    [media.desktop]: {
      height: BOARD_LIST_BODY_H_DESKTOP,
      minHeight: BOARD_LIST_BODY_H_DESKTOP,
      maxHeight: BOARD_LIST_BODY_H_DESKTOP,
      overflow: 'visible',
    },
  },
});

export const listPanelFetching = style({
  opacity: 0.72,
  transition: 'opacity 0.15s ease',
});

export const listPagination = style({
  flexShrink: 0,
  paddingTop: 16,
});

export const empty = style({
  padding: '48px 16px',
  textAlign: 'center',
  fontSize: 15,
  lineHeight: '22px',
  color: vars.color.primary600,
});

export const message = style({
  padding: '24px 0',
  textAlign: 'center',
  color: vars.color.primary600,
});

export const errorText = style({
  padding: '24px 0',
  textAlign: 'center',
  color: vars.color.error500,
});

export { communityPage as page } from '../_shared/communityPage.css';
