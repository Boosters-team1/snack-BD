import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

/** 목록 영역 스크롤 — 커뮤니티 `communityScrollHidden`과 달리 스크롤바 표시 */
const faqListScroll = {
  overflowY: 'auto' as const,
  overflowX: 'hidden' as const,
  WebkitOverflowScrolling: 'touch' as const,
  scrollbarWidth: 'thin' as const,
  scrollbarColor: `${vars.color.primary300} ${vars.color.background500}`,
  selectors: {
    '&::-webkit-scrollbar': {
      width: 8,
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: vars.color.primary300,
      borderRadius: 4,
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: vars.color.background500,
    },
  },
};

/** 관리 크림 본문 안에서 제목 아래 영역 전체 사용 */
export const faqManagePage = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

/** 테이블 헤더 + 목록 — 본문 높이에서 상단만 제외 */
export const faqContentGrow = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

const faqGridColsTablet = '56px minmax(160px,1.5fr) minmax(200px,2fr) 88px';
const faqGridColsDesktop = '64px minmax(200px,1.5fr) minmax(280px,2fr) 100px';

const lineClamp2 = {
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical' as const,
  overflow: 'hidden',
  wordBreak: 'break-word' as const,
};

/** 자유게시판 `boardTableHeader` — 레이블만 흰 배경 */
export const faqTableHeader = style({
  display: 'none',
  flexShrink: 0,
  marginTop: 16,
  padding: '14px 20px',
  borderRadius: 16,
  backgroundColor: vars.color.white,
  boxSizing: 'border-box',
  border: `1px solid ${vars.color.line200}`,
  gridTemplateColumns: faqGridColsTablet,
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
      gridTemplateColumns: faqGridColsDesktop,
    },
  },
});

/**
 * 헤더 아래 ~ 본문 하단(약간 여백)까지 스크롤 박스가 채움.
 * `paddingBottom`만 시안만큼 남김.
 */
export const faqListArea = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  marginTop: 16,
  paddingBottom: 16,
  overflow: 'hidden',
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      marginTop: 0,
      paddingBottom: 20,
    },
    [media.desktop]: {
      paddingBottom: 24,
    },
  },
});

/** 본문 남은 높이 = 스크롤 영역 (FAQ 많을 때만 스크롤) */
export const faqRowList = style({
  margin: 0,
  padding: 0,
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minHeight: 0,
  boxSizing: 'border-box',
  ...faqListScroll,
});

export const faqRowItem = style({
  flexShrink: 0,
});

/** 자유게시판 `postRow` — 데이터 행은 페이지 크림과 동일 */
export const faqRowInner = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  padding: '14px 16px',
  boxSizing: 'border-box',
  borderBottom: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.background400,
  cursor: 'pointer',
  transition: 'background-color 0.15s ease',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.background500,
    },
  },
  '@media': {
    [media.tablet]: {
      display: 'grid',
      gridTemplateColumns: faqGridColsTablet,
      gap: 16,
      alignItems: 'start',
      padding: '14px 20px',
    },
    [media.desktop]: {
      padding: '16px 28px',
      gridTemplateColumns: faqGridColsDesktop,
      gap: 20,
    },
  },
});

export const faqRowSort = style({
  fontSize: 14,
  fontWeight: 600,
  lineHeight: '20px',
  color: vars.color.primary600,
  '@media': {
    [media.tablet]: {
      textAlign: 'center',
    },
  },
});

export const faqRowQuestion = style([
  {
    margin: 0,
    fontSize: 15,
    fontWeight: 700,
    lineHeight: '20px',
    color: vars.color.primary950,
  },
  lineClamp2,
]);

export const faqRowAnswer = style([
  {
    margin: 0,
    fontSize: 13,
    lineHeight: '18px',
    color: vars.color.primary600,
    whiteSpace: 'pre-wrap',
  },
  lineClamp2,
]);

export const faqRowDelete = style({
  display: 'flex',
  justifyContent: 'flex-end',
  alignSelf: 'flex-start',
  '@media': {
    [media.tablet]: {
      alignSelf: 'center',
    },
  },
});
