import { style } from '@vanilla-extract/css';
import { tabletOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

import {
  USERS_LIST_BODY_H_MOBILE,
  USERS_LIST_BODY_H_TABLET,
} from './_components/memberRow.css';



/** 고정 본문(992px) 안에서 목록+페이지네이션이 함께 들어가도록 */
export const usersManagePage = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

/** 회원 목록이 있을 때 — 테이블 헤더·목록·페이지네이션 세로 flex */
export const usersContentGrow = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

/** 목록 flex 영역 (데스크톱: 남은 높이 − 페이지네이션) */
export const usersListArea = style({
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
    },
  },
});

/** 모바일·태블릿: 6행 고정 / 데스크톱: 남은 높이 안에서 스크롤 */
export const memberList = style({
  display: 'flex',
  flexDirection: 'column',
  flexShrink: 0,
  boxSizing: 'border-box',
  height: USERS_LIST_BODY_H_MOBILE,
  minHeight: USERS_LIST_BODY_H_MOBILE,
  maxHeight: USERS_LIST_BODY_H_MOBILE,
  overflow: 'hidden',
  '@media': {
    [tabletOnly]: {
      height: USERS_LIST_BODY_H_TABLET,
      minHeight: USERS_LIST_BODY_H_TABLET,
      maxHeight: USERS_LIST_BODY_H_TABLET,
    },
    [media.desktop]: {
      flex: 1,
      flexShrink: 1,
      height: 'auto',
      minHeight: 0,
      maxHeight: 'none',
      overflowY: 'auto',
      overflowX: 'hidden',
      WebkitOverflowScrolling: 'touch',
    },
  },
});

export const usersPagination = style({
  flexShrink: 0,
  marginTop: 24,
  '@media': {
    [media.desktop]: {
      marginTop: 20,
      paddingTop: 0,
    },
  },
});

export const pageTitleRow = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  width: '100%',
});

/** 태블릿·모바일: 제목 옆 텍스트 버튼 */
export const inviteLinkBtn = style({
  flexShrink: 0,
  border: 'none',
  background: 'transparent',
  padding: 0,
  fontFamily: 'inherit',
  fontSize: 15,
  lineHeight: '20px',
  fontWeight: 700,
  color: vars.color.primaryOrange400,
  cursor: 'pointer',
  letterSpacing: '-0.02em',
  '@media': {
    [media.tablet]: {
      fontSize: 16,
      lineHeight: '22px',
    },
    [media.desktop]: {
      display: 'none',
    },
  },
});

/** 데스크톱: 검색창 옆 오렌지 CTA */
export const inviteDesktopBtn = style({
  display: 'none',
  flexShrink: 0,
  '@media': {
    [media.desktop]: {
      display: 'inline-flex',
    },
  },
});

export const usersToolbar = style({
  flexDirection: 'column',
  alignItems: 'stretch',
  '@media': {
    [media.desktop]: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
  },
});

export const usersSearchWrap = style({
  maxWidth: 'none',
  width: '100%',
  '@media': {
    [media.desktop]: {
      maxWidth: 560,
    },
  },
});

export const emptyArtBlock = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  marginBottom: 4,
});

export const emptyIllustration = style({
  display: 'block',
  width: 200,
  height: 'auto',
  maxWidth: '100%',
  '@media': {
    [media.tablet]: {
      width: 240,
    },
    [media.desktop]: {
      width: 400,
    },
  },
});

export {tableHeaderNote, usersTableHeader as tableHeader} from '../_shared/manageTableHeader.css';