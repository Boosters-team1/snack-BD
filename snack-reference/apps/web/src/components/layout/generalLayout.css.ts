import { narrowLandingMainHeight } from '@/app/(landing)/landingConstants';
import { style } from '@vanilla-extract/css';
import { GNB_HEIGHT_DESKTOP, LIST_PAGE_MIN_HEIGHT_DESKTOP } from '@/styles/layout.constants';
import { belowAppDesktop, tabletOnly } from '@/styles/mediaQueries';

import { media, vars } from '@/styles/vars.css';

/** 관리(/manage) 크림 본문 — 모바일 812 / 태블릿 1022(상품 목록 744×1022 시안) */
const manageMainHeightMobilePx = `${String(narrowLandingMainHeight)}px`;
const manageMainHeightTabletPx = '1022px';

const tabletToDesktop1399 = tabletOnly;

/**
 * 상품 목록 시안: GNB 상단 ~ 페이지 하단 = 1734px.
 * GNB 높이는 `appGnb.css.ts` 데스크톱과 동기(현재 88px).
 */
const productListViewportHeightDesktop = '1734px';
const gnbHeightDesktopSync = `${String(GNB_HEIGHT_DESKTOP)}px`;
/** `<main>` 안 GNB 아래 크림 컬럼 — 헤더 + 본문 = 1734px */
const productListMainBelowGnbDesktop = `calc(${productListViewportHeightDesktop} - ${gnbHeightDesktopSync})`;

/** 바깥 뷰포트: 시안 프레임 밖은 흰색, 프레임은 inner에서 크림으로 칠함 */
export const outerLogin = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'stretch',
  width: '100%',
  flex: 1,
  minHeight: 0,
  padding: 0,
  boxSizing: 'border-box',
  backgroundColor: vars.color.white,
});

export const outerAuth = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '0 0 24px',
  width: '100%',
  backgroundColor: vars.color.white,
  '@media': {
    [media.tablet]: {
      padding: '0 0 72px',
    },
    [media.desktop]: {
      minHeight: '1734px',
      padding: '0 0 24px',
      alignItems: 'flex-start',
    },
  },
});

export const outerDefault = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  padding: '0 0 24px',
  width: '100%',
  backgroundColor: vars.color.white,
  '@media': {
    [media.desktop]: {
      minHeight: '1734px',
      padding: '0 0 24px',
    },
  },
});

export const outerProducts = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  width: '100%',
  boxSizing: 'border-box',
  backgroundColor: vars.color.white,
  padding: '0 0 24px',
  '@media': {
    [media.desktop]: {
      padding: '0 0 24px',
    },
  },
});

/** 상품 목록(`/products`)만: 데스크톱에서 본문 높이 = 1734px − GNB */
export const outerProductList = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'stretch',
  width: '100%',
  boxSizing: 'border-box',
  backgroundColor: vars.color.white,
  padding: '0 0 24px',
  '@media': {
    [media.desktop]: {
      height: productListMainBelowGnbDesktop,
      minHeight: productListMainBelowGnbDesktop,
      maxHeight: productListMainBelowGnbDesktop,
      padding: 0,
      boxSizing: 'border-box',
    },
  },
});

export const outerLanding = style({
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minHeight: 0,
  width: '100%',
  backgroundColor: vars.color.white,
  padding: '0 0 24px',
  boxSizing: 'border-box',
  '@media': {
    [belowAppDesktop]: {
      flex: '0 0 auto',
      flexShrink: 0,
      minHeight: narrowLandingMainHeight,
      height: narrowLandingMainHeight,
      maxHeight: narrowLandingMainHeight,
      padding: 0,
    },
    [media.desktop]: {
      flex: '0 0 auto',
      flexShrink: 0,
      minHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
      height: LIST_PAGE_MIN_HEIGHT_DESKTOP,
      maxHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
      padding: 0,
    },
  },
});

export const innerLogin = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'flex-start',
  width: '100%',
  maxWidth: 372,
  marginLeft: 'auto',
  marginRight: 'auto',
  minHeight: 0,
  flex: 1,
  boxSizing: 'border-box',
  padding: 0,
  backgroundColor: vars.color.background400,
  '@media': {
    [media.tablet]: {
      maxWidth: 1096,
    },
    [media.desktop]: {
      maxWidth: 1920,
    },
  },
});

/** 장바구니 등: 데스크톱에서만 1920 한도, 모바일·태블릿은 뷰포트 폭까지 크림 */
export const innerConstrained = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  maxWidth: 1920,
  marginLeft: 'auto',
  marginRight: 'auto',
  backgroundColor: vars.color.background400,
  boxSizing: 'border-box',
  '@media': {
    [media.desktop]: {
      padding: '0 120px',
    },
  },
});

/** 관리(/manage): 모바일·태블릿에서 크림 아래 여백 없이 뷰포트에 맞춤 */
export const outerManage = style([
  outerProducts,
  {
    '@media': {
      [belowAppDesktop]: {
        padding: 0,
      },
    },
  },
]);

/** 자유게시판·FAQ: 미디어별 고정 높이(본문이 늘어나지 않음) */
export const outerCommunity = style([
  outerProducts,
  {
    '@media': {
      [belowAppDesktop]: {
        padding: 0,
        flex: '0 0 auto',
        flexShrink: 0,
        minHeight: manageMainHeightMobilePx,
        height: manageMainHeightMobilePx,
        maxHeight: manageMainHeightMobilePx,
      },
      [tabletOnly]: {
        flex: '0 0 auto',
        flexShrink: 0,
        minHeight: manageMainHeightTabletPx,
        height: manageMainHeightTabletPx,
        maxHeight: manageMainHeightTabletPx,
      },
      [media.desktop]: {
        flex: '0 0 auto',
        flexShrink: 0,
        minHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
        height: LIST_PAGE_MIN_HEIGHT_DESKTOP,
        maxHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
        padding: 0,
      },
    },
  },
]);

/** 상품·프로필: 시안 고정 캔버스 폭(375 / 744 / 1920) 안만 크림 */
export const innerProducts = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  maxWidth: 375,
  marginLeft: 'auto',
  marginRight: 'auto',
  minHeight: 0,
  flex: 1,
  boxSizing: 'border-box',
  backgroundColor: vars.color.background400,
  '@media': {
    [tabletToDesktop1399]: {
      maxWidth: 744,
    },
    [media.desktop]: {
      maxWidth: 1920,
      padding: 0,
    },
  },
});

/**
 * 관리(/manage): 모바일 812 / 태블릿 1022 / 데스크톱 992px(1080−GNB) 크림 고정.
 * 내부에서 flex로 목록·스크롤 영역만 하단까지 채움.
 */
export const innerManage = style([
  innerProducts,
  {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    '@media': {
      [belowAppDesktop]: {
        flex: '0 0 auto',
        flexShrink: 0,
        minHeight: manageMainHeightMobilePx,
        height: manageMainHeightMobilePx,
        maxHeight: manageMainHeightMobilePx,
      },
      [tabletOnly]: {
        flex: '0 0 auto',
        flexShrink: 0,
        minHeight: manageMainHeightTabletPx,
        height: manageMainHeightTabletPx,
        maxHeight: manageMainHeightTabletPx,
      },
      [media.desktop]: {
        flex: '0 0 auto',
        flexShrink: 0,
        minHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
        height: LIST_PAGE_MIN_HEIGHT_DESKTOP,
        maxHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
      },
    },
  },
]);

/**
 * 커뮤니티: 모바일 812 / 태블릿 1022 / 데스크톱 992px(1080−GNB) 고정.
 * 게시글 수와 무관하게 크림 영역 높이 유지, 내부 page에서 스크롤.
 */
export const innerCommunity = style([
  innerProducts,
  {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    '@media': {
      [belowAppDesktop]: {
        flex: '0 0 auto',
        flexShrink: 0,
        minHeight: manageMainHeightMobilePx,
        height: manageMainHeightMobilePx,
        maxHeight: manageMainHeightMobilePx,
      },
      [tabletOnly]: {
        flex: '0 0 auto',
        flexShrink: 0,
        minHeight: manageMainHeightTabletPx,
        height: manageMainHeightTabletPx,
        maxHeight: manageMainHeightTabletPx,
      },
      [media.desktop]: {
        flex: '0 0 auto',
        flexShrink: 0,
        minHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
        height: LIST_PAGE_MIN_HEIGHT_DESKTOP,
        maxHeight: LIST_PAGE_MIN_HEIGHT_DESKTOP,
      },
    },
  },
]);

/** 상품 목록(`/products`)만: 데스크톱은 outer(1734−GNB) 높이에 맞춰 채움 */
export const innerProductsList = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  maxWidth: 375,
  marginLeft: 'auto',
  marginRight: 'auto',
  minHeight: 0,
  flexGrow: 0,
  flexShrink: 1,
  flexBasis: 'auto',
  boxSizing: 'border-box',
  backgroundColor: vars.color.background400,
  '@media': {
    [tabletToDesktop1399]: {
      maxWidth: 744,
    },
    [media.desktop]: {
      maxWidth: 1920,
      padding: 0,
      flexGrow: 1,
      height: '100%',
      maxHeight: '100%',
      minHeight: 0,
      alignSelf: 'stretch',
    },
  },
});

/** 랜딩: 312 / 744 / 1920 프레임 안만 크림 (바깥은 outer 흰색) */
export const innerLanding = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  maxWidth: 312,
  marginLeft: 'auto',
  marginRight: 'auto',
  minHeight: 0,
  flex: 1,
  boxSizing: 'border-box',
  padding: 0,
  backgroundColor: vars.color.background400,
  '@media': {
    [belowAppDesktop]: {
      flex: '0 0 auto',
      flexShrink: 0,
      height: '100%',
      minHeight: '100%',
      maxHeight: '100%',
    },
    [tabletOnly]: {
      maxWidth: 744,
    },
    [media.desktop]: {
      maxWidth: 1920,
      flex: '0 0 auto',
      flexShrink: 0,
      height: '100%',
      minHeight: '100%',
      maxHeight: '100%',
    },
  },
});
