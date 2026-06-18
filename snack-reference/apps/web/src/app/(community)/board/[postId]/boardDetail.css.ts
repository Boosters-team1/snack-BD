import { style } from '@vanilla-extract/css';

import { media, vars } from '@/styles/vars.css';



export const back = style({
  display: 'inline-flex',
  alignItems: 'center',
  flexShrink: 0,
  marginBottom: 16,
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.primaryOrange400,
  textDecoration: 'none',
  '@media': {
    [media.desktop]: {
      marginBottom: 20,
      fontSize: 15,
    },
  },
});

export const detailCard = style({
  flexShrink: 0,
  marginBottom: 20,
  borderRadius: 16,
  border: `1px solid ${vars.color.line200}`,
  overflow: 'hidden',
  backgroundColor: vars.color.white,
  '@media': {
    [media.desktop]: {
      marginBottom: 24,
      borderRadius: 18,
    },
  },
});

export const detailHead = style({
  padding: '16px 16px 14px',
  borderBottom: `1px solid ${vars.color.line200}`,
  backgroundColor: vars.color.white,
  '@media': {
    [media.tablet]: {
      padding: '18px 20px 16px',
    },
    [media.desktop]: {
      padding: '20px 28px 18px',
    },
  },
});

export const titleRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  minWidth: 0,
  marginBottom: 12,
});

export const detailNo = style({
  flexShrink: 0,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
  fontSize: 13,
  lineHeight: '18px',
  color: vars.color.primary600,
  '@media': {
    [media.tablet]: {
      fontSize: 14,
      lineHeight: '20px',
    },
  },
});

export const detailNoLabel = style({
  fontWeight: 700,
  color: vars.color.primary700,
});

export const detailTitle = style({
  margin: 0,
  flex: 1,
  minWidth: 0,
  fontSize: 18,
  fontWeight: 700,
  lineHeight: '24px',
  color: vars.color.primary950,
  wordBreak: 'break-word',
  '@media': {
    [media.tablet]: {
      fontSize: 20,
      lineHeight: '28px',
    },
    [media.desktop]: {
      fontSize: 22,
      lineHeight: '30px',
    },
  },
});

export const metaRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '8px 12px',
});

export const metaAuthor = style({
  fontSize: 13,
  lineHeight: '18px',
  color: vars.color.primary500,
});

export const metaDate = style({
  fontSize: 13,
  lineHeight: '18px',
  color: vars.color.primary500,
});

export const metaActions = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  marginLeft: 'auto',
});

export const detailBody = style({
  padding: '16px',
  backgroundColor: vars.color.background400,
  '@media': {
    [media.tablet]: {
      padding: '18px 20px',
    },
    [media.desktop]: {
      padding: '20px 28px',
    },
  },
});

export const body = style({
  margin: 0,
  fontSize: 15,
  lineHeight: '24px',
  color: vars.color.primary700,
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
});

export const commentsWrap = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  borderRadius: 16,
  border: `1px solid ${vars.color.line200}`,
  overflow: 'hidden',
  backgroundColor: vars.color.background400,
  '@media': {
    [media.desktop]: {
      borderRadius: 18,
    },
  },
});

/** 입력 영역 아래 댓글 목록만 세로 스크롤 */
export const commentListScroll = style({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  overflowX: 'hidden',
  WebkitOverflowScrolling: 'touch',
  backgroundColor: vars.color.background400,
});

export const commentPrompt = style({
  margin: 0,
  padding: '14px 16px 0',
  fontSize: 14,
  fontWeight: 600,
  lineHeight: '20px',
  color: vars.color.primary700,
  flexShrink: 0,
  '@media': {
    [media.tablet]: {
      padding: '16px 20px 0',
      fontSize: 15,
      lineHeight: '22px',
    },
    [media.desktop]: {
      padding: '18px 28px 0',
    },
  },
});

export const commentList = style({
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const commentItem = style({
  padding: '14px 16px',
  borderBottom: `1px solid ${vars.color.primary200}`,
  selectors: {
    '&:last-child': {
      borderBottom: 'none',
    },
  },
  '@media': {
    [media.tablet]: {
      padding: '14px 20px',
    },
    [media.desktop]: {
      padding: '16px 28px',
    },
  },
});

export const commentHeadRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  marginBottom: 6,
});

export const commentMeta = style({
  margin: 0,
  fontSize: 13,
  fontWeight: 600,
  lineHeight: '18px',
  color: vars.color.primary600,
});

export const commentBody = style({
  margin: 0,
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary700,
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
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

export {communityPage as page} from '../../_shared/communityPage.css';