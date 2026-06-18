import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

/** 상품 상세: 시안 폭(375/744/1920) 전체를 쓰므로 목록용 `maxWidth: 1200` 없음 */
export const productDetailPage = style({
  width: '100%',
  maxWidth: '100%',
  margin: 0,
  padding: '24px 0 48px',
  minHeight: '60vh',
  backgroundColor: vars.color.background400,
  boxSizing: 'border-box',
  position: 'relative',
  '@media': {
    [media.tablet]: {
      padding: '32px 0 48px',
    },
    [media.desktop]: {
      padding: '0 0 48px',
      minHeight: 'auto',
    },
  },
});

/** 상세 본문(브레드크럼·갤러리·info): 모바일·태블릿 24px / 데스크톱 120px — 카테고리 탭과 동일 기준 */
export const detailBodyInset = style({
  boxSizing: 'border-box',
  width: '100%',
  paddingLeft: 24,
  paddingRight: 24,
  '@media': {
    [media.desktop]: {
      paddingLeft: 120,
      paddingRight: 120,
    },
  },
});

export const message = style({
  textAlign: 'center',
  /** 가로 인셋은 부모(리스트 스크롤 / 상세 `detailBodyInset`)가 담당 */
  padding: '48px 0',
  color: vars.color.primary600,
  boxSizing: 'border-box',
});

export const errorText = style({
  textAlign: 'center',
  padding: '48px 0',
  color: vars.color.error500,
  boxSizing: 'border-box',
});
