import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

const pretendard = `'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif`;

/** 상품 리스트 툴바·카테고리와 동일 좌우 인셋 */
export const pageHeader = style({
  boxSizing: 'border-box',
  flexShrink: 0,
  paddingLeft: 24,
  paddingRight: 24,
  paddingTop: 10,
  '@media': {
    [media.desktop]: {
      paddingLeft: 120,
      paddingRight: 120,
      paddingTop: 24,
    },
  },
});

export const title = style({
  margin: 0,
  padding: '0 0 20px',
  fontFamily: pretendard,
  fontSize: 18,
  fontWeight: 700,
  lineHeight: '22px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: {
      fontSize: 24,
      lineHeight: '32px',
    },
  },
});

export const divider = style({
  height: 1,
  margin: '0 -24px',
  backgroundColor: vars.color.gray300,
  '@media': {
    [media.desktop]: {
      margin: 0,
    },
  },
});

/** 6-Snack 찜목록: 구분선 아래 그리드 상단 여백 */
export const listSection = style({
  paddingTop: 20,
  '@media': {
    [media.tablet]: { paddingTop: 30 },
    [media.desktop]: { paddingTop: 30 },
  },
});

export const message = style({
  padding: '48px 0',
  textAlign: 'center',
  color: vars.color.primary700,
  fontFamily: pretendard,
  fontSize: 16,
  lineHeight: '24px',
});

export const errorText = style({
  padding: '48px 0',
  textAlign: 'center',
  fontFamily: pretendard,
  color: vars.color.error500,
});
