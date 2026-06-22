

import { media } from '@/styles/vars.css';

/** 앱 공통 브레이크포인트 (`mediaQueries` / `vars.media` 와 동기) */


export const layoutWide = media.desktop;

export const pretendard = `'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif`;

/** 데스크톱: `layout.constants` LIST_PAGE_MIN_HEIGHT_DESKTOP 와 동일 (1080 − GNB 88) */


/** GNB 높이 — `landing.css` 의 svh calc 등에서 사용 */


/** 모바일·태블릿: 크림 본문 812 (GNB 제외, 375×812 시안) */
export const narrowLandingMainHeight = 812;

/** 모바일(375×812 시안) 간격 — GNB 아래 크림 영역 */
export const mobileLandingPaddingTopPx = 70;
export const mobileLogoToAuthGapPx = 40;
export const mobileAuthButtonsGapPx = 10;
/** 회원가입 버튼 하단 ~ 첫 말풍선 */
export const mobileAuthToBubblesGapPx = 160;  //모바일 말풍선 위치 조정
export const mobileBubbleGridGapPx = 12;
export const mobileAuthMaxWidthPx = 268;
export const mobileHeroHeightPx = 310;

/** 태블릿 말풍선 오버레이 — pill 하단 기준 */
export const tabletBubbleOverlayTopPx = 160;

/** 데스크톱 말풍선 오버레이 */
export const desktopBubbleOverlayTopPx = 59;

export const headlineType = {
  fontFamily: pretendard,
  fontStyle: 'normal' as const,
  fontWeight: 700,
  textAlign: 'center' as const,
  margin: 0,
};

export type LandingBubbleNarrowClass = 'gWant' | 'gAdmin' | 'gVariety' | 'gFast';

export const LANDING_BUBBLES: readonly {
  id: string;
  label: string;
  narrowClass: LandingBubbleNarrowClass;
}[] = [
  { id: 'want', label: '쉽고 빠르게 구매를 요청해보세요', narrowClass: 'gWant' },
  { id: 'admin', label: '다양한 품목도 한 눈에 파악해요', narrowClass: 'gAdmin' },
  { id: 'variety', label: '내가 원하는 간식을, 원하는 만큼!', narrowClass: 'gVariety' },
  { id: 'fast', label: '관리자와 유저 모두 이용 가능해요', narrowClass: 'gFast' },
];

export {GNB_HEIGHT_DESKTOP as landingGnbHeightDesktopPx, LIST_PAGE_MIN_HEIGHT_DESKTOP as desktopLandingMainHeight} from '@/styles/layout.constants';
export {mobileOnly as layoutMobile, tabletOnly as layoutTablet} from '@/styles/mediaQueries';