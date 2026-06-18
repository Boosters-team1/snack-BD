import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { belowAppDesktop } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

/** 상품 이미지 프레임 — 데스크톱 402×402, 패딩 73 상하 · 120 좌우, 남은 면적에 이미지 contain */
export const imageWrap = style({
  display: 'flex',
  alignSelf: 'stretch',
  boxSizing: 'border-box',
  width: '100%',
  minHeight: 200,
  padding: 20,
  flexShrink: 0,
  alignItems: 'stretch',
  background: '#FFF',
  borderRadius: 20,
  overflow: 'hidden',
  '@media': {
    [belowAppDesktop]: {
      minHeight: 'auto',
      /** 시안: 상하 23px, 좌우 최대 45px — 셀 폭이 좁으면 clamp로 158px 박스 가운데 정렬 */
      paddingTop: 23,
      paddingBottom: 23,
      paddingLeft: 'clamp(6px, calc((100% - 158px) / 2), 45px)',
      paddingRight: 'clamp(6px, calc((100% - 158px) / 2), 45px)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    [media.desktop]: {
      width: '402px',
      height: '402px',
      minHeight: '402px',
      padding: '73px 0px', //73,  120px
    },
  },
});

export const imageInner = style({
  position: 'relative',
  flex: '1 1 auto',
  minWidth: 0,
  minHeight: 0,
  alignSelf: 'stretch',
  '@media': {
    [belowAppDesktop]: {
      flex: '0 0 auto',
      width: 158,
      height: 158,
      minWidth: 158,
      minHeight: 158,
      maxWidth: '100%',
      maxHeight: '100%',
      alignSelf: 'center',
    },
  },
});

/** 카테고리명 행: 왼쪽 카테고리 / 오른쪽 시안 패널(최대 402px, 남는 폭만 사용) */
export const categoryRow = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 12,
  width: '100%',
  minWidth: 0,
});

/** 카테고리명 행 최우측 — 디자인 시안 배경 블록 */
export const categoryAside = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 24,
  flex: '0 0 auto',
  maxWidth: '402px',
  minWidth: 0,
  boxSizing: 'border-box',
  backgroundColor: 'transparent',
  padding: '8px 12px',
});

export const purchaseInCategoryAside = style({
  fontFamily: pretendard,
  fontSize: 13,
  fontWeight: 700,
  lineHeight: '16px',
  color: vars.color.primaryOrange400,
  whiteSpace: 'nowrap',
  minWidth: 0,
  maxWidth: '100%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  '@media': {
    [belowAppDesktop]: {
      fontSize: 12,
      lineHeight: '15px',
    },
  },
});

export const categoryName = style({
  fontFamily: pretendard,
  fontSize: 16,
  fontStyle: 'normal',
  fontWeight: 400,
  lineHeight: '26px',
  color: '#999',
  flex: '1 1 0%',
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  '@media': {
    [belowAppDesktop]: {
      fontSize: 12,
      lineHeight: '18px',
    },
  },
});

export const nameRow = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 8,
  width: '100%',
});

export const productName = style({
  fontFamily: pretendard,
  fontSize: 20,
  fontStyle: 'normal',
  fontWeight: 600,
  lineHeight: '32px',
  color: '#1F1F1F',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  flex: 1,
  minWidth: 0,
  '@media': {
    [belowAppDesktop]: {
      fontSize: 14,
      lineHeight: '32px',
    },
  },
});

export const heart = style({
  flexShrink: 0,
  fontSize: 14,
  lineHeight: '32px',
  color: vars.color.error500,
  '@media': {
    [belowAppDesktop]: {
      fontSize: 18,
      lineHeight: '32px',
    },
  },
});

export const price = style({
  fontFamily: pretendard,
  fontSize: 32,
  fontStyle: 'normal',
  fontWeight: 700,
  lineHeight: '42px',
  color: '#1F1F1F',
  '@media': {
    [belowAppDesktop]: {
      fontSize: 20,
      lineHeight: '28px',
    },
  },
});
