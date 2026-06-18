import { style } from '@vanilla-extract/css';
import { tabletOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

export const page = style({
  width: '100%',
  maxWidth: 1200,
  margin: '0 auto',
  /** 좌우 인셋은 카테고리·툴바·스크롤 영역에서 시안(24/120)으로 통일 — 여기서는 세로만 */
  padding: '24px 0 48px',
  minHeight: '60vh',
  /** 로그인 본문(`outerLogin`)과 동일 크림 배경 */
  backgroundColor: vars.color.background400,
  boxSizing: 'border-box',
  position: 'relative',
  '@media': {
    [media.tablet]: {
      padding: '32px 0 48px',
    },
    [media.desktop]: {
      maxWidth: '100%',
      margin: 0,
      padding: 0,
      minHeight: 0,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    },
  },
});

/** 상품 목록 페이지: 가로 패딩은 건드리지 않음(카테고리·리스트 스크롤이 24/120 담당) */
export const productsPageFullBleed = style({
  maxWidth: '100%',
  paddingTop: 8,
  paddingBottom: 48,
  '@media': {
    [media.tablet]: {
      paddingTop: 12,
      paddingBottom: 48,
    },
    [media.desktop]: {
      paddingTop: 0,
      paddingBottom: 0,
    },
  },
});

/**
 * 데스크톱: `outerProductList` 높이(1734px−GNB) 안에서 카테고리·툴바·리스트를 flex로 배치.
 * 전체 1734px는 `GeneralLayout`의 outer + `AppGnb`가 담당.
 */
export const productsPageDesktopFrame = style({
  '@media': {
    [media.desktop]: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
      overflow: 'hidden',
    },
  },
});

/** 고정 시안 캔버스 바깥 — 가로 스크롤 허용 */
export const productsListFixedOuter = style({
  display: 'flex',
  justifyContent: 'center',
  width: '100%',
  boxSizing: 'border-box',
  '@media': {
    [media.desktop]: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'stretch',
    },
  },
});

/**
 * 상품 그리드 영역
 * mobile 375×980 / tablet 744×1022 /
 * desktop: GNB 아래 할당 높이(1734−88) 안에서 flex로 남는 세로 공간 채움
 */
export const productsListFixedCanvas = style({
  position: 'relative',
  flexShrink: 0,
  boxSizing: 'border-box',
  overflow: 'hidden',
  backgroundColor: vars.color.background400,
  display: 'flex',
  flexDirection: 'column',
  width: '375px',
  height: '980px',
  '@media': {
    [tabletOnly]: {
      width: '744px',
      height: '1022px',
    },
    [media.desktop]: {
      flex: 1,
      flexShrink: 1,
      minHeight: 0,
      width: 'min(1920px, 100%)',
      alignSelf: 'center',
    },
  },
});

export const productsListFixedScroll = style({
  flex: 1,
  minHeight: 0,
  width: '100%',
  boxSizing: 'border-box',
  overflowY: 'auto',
  overflowX: 'hidden',
  /** 모바일·태블릿: 시안 좌우 24px 다음에 그리드 */
  padding: '8px 24px 88px',
  '@media': {
    [media.tablet]: {
      padding: '12px 24px 96px',
    },
    [media.desktop]: {
      flex: '1 1 auto',
      minHeight: 0,
      /** 데스크톱: 좌우 120px — 4×402 + 3×24 = 1680 가운데 정렬. 하단 여백은 더 보기가 프레임 안에 들어오도록 조금 축소 */
      padding: '20px 120px 28px',
    },
  },
});
