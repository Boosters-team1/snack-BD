import { screenMediaQuery } from './breakpoints';

export {
  BREAKPOINT_BELOW_DESKTOP_MAX_PX,
  BREAKPOINT_DESKTOP_MIN_PX,
  BREAKPOINT_MOBILE_MAX_PX,
  BREAKPOINT_TABLET_MIN_PX,
  matchMediaQuery,
  screenMediaQuery,
} from './breakpoints';

/** ≤743px (태블릿 시작 744px 기준) */
export const mobileOnly = screenMediaQuery.mobileOnly;

/** 744px–1399px */
export const tabletOnly = screenMediaQuery.tabletOnly;

/** 1400px 데스크톱 미만 (모바일 + 태블릿) */
export const belowAppDesktop = screenMediaQuery.belowAppDesktop;
