import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { belowAppDesktop } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

/** 상품 목록 그리드 — 고정 캔버스 기준 열·간격 (모바 2열 / 태블 4열 / 데스크 4×402) */
export const productGrid = style({
  display: 'grid',
  width: '100%',
  boxSizing: 'border-box',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  columnGap: 24,
  rowGap: 40,
  '@media': {
    [media.tablet]: {
      gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
      columnGap: 10,
      rowGap: 40,
    },
    [media.desktop]: {
      gridTemplateColumns: 'repeat(4, 402px)',
      justifyContent: 'center',
      columnGap: 24,
      /** 1734 시안(−GNB) 안에 더 보기까지 맞추기 위한 소폭 축소 */
      rowGap: 48,
    },
  },
});

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 24,
  width: '100%',
  maxWidth: '100%',
  minWidth: 0,
  /** 이미지 아래(카테고리·상품명·가격)는 페이지 크림과 동일 — 썸네일은 imageWrap이 흰색 */
  backgroundColor: vars.color.background400,
  borderRadius: 0,
  overflow: 'visible',
  textDecoration: 'none',
  color: 'inherit',
  transition: 'opacity 0.15s ease',
  '@media': {
    [belowAppDesktop]: {
      gap: 16,
    },
    [media.desktop]: {
      width: '402px',
      maxWidth: '402px',
    },
  },
  ':hover': {
    opacity: 0.92,
  },
});

/**
 * 상품 등록: 리스트 블록 기준 — 더 보기 버튼 상단보다 50px 위, 콘텐츠 최우측(그리드와 동일 폭)
 * 모든 브레이크포인트 동일 간격(loadMoreBtn 높이 64px + 50px)
 */
export const registerFabAnchored = style({
  position: 'absolute',
  zIndex: 205,
  boxSizing: 'border-box',
  right: 0,
  bottom: 'calc(64px + 50px)',
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '20px',
  padding: '12px 18px',
  borderRadius: vars.radius.full,
  border: 'none',
  backgroundColor: vars.color.secondaryIllustration06,
  color: vars.color.white,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  boxShadow: '0 4px 16px rgba(100, 211, 150, 0.4)',
  ':hover': {
    opacity: 0.92,
  },
  '@media': {
    [media.tablet]: {
      padding: '14px 22px',
      fontSize: 15,
    },
  },
});

export const loadMoreWrap = style({
  display: 'flex',
  justifyContent: 'center',
  /** 상품 그리드 전체 아래와 더보기 버튼 사이 */
  marginTop: 136,
  '@media': {
    [belowAppDesktop]: {
      marginTop: 24,
    },
    [media.desktop]: {
      /** 데스크톱: 시안 높이 안에서 더 보기 잘림 방지 */
      marginTop: 56,
    },
  },
});

export const listBlock = style({
  position: 'relative',
  width: '100%',
  minWidth: 0,
});

/** 더 보기 행과 동일 높이 — 버튼 미표시 시에도 FAB 앵커 유지 */
export const loadMoreSpacer = style({
  boxSizing: 'border-box',
  width: 'min(640px, 100%)',
  height: 64,
  margin: 0,
  padding: 0,
  visibility: 'hidden',
  pointerEvents: 'none',
  flexShrink: 0,
});

export const loadMoreBtn = style({
  boxSizing: 'border-box',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 'min(640px, 100%)',
  height: 64,
  padding: 0,
  borderRadius: vars.radius.full,
  border: `2px solid ${vars.color.primaryOrange400}`,
  backgroundColor: vars.color.white,
  color: vars.color.primaryOrange400,
  fontSize: 20,
  lineHeight: '28px',
  fontWeight: 600,
  cursor: 'pointer',
  ':disabled': {
    opacity: 0.45,
    cursor: 'not-allowed',
    color: vars.color.primaryOrange300,
    borderColor: vars.color.primaryOrange300,
  },
});
