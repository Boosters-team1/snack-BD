/** Figma 앱 breakpoint — 태블릿 744px~, 데스크톱 1400px~ (모바일 상한은 tablet min - 1) */
export const BREAKPOINT_TABLET_MIN_PX = 744;
export const BREAKPOINT_DESKTOP_MIN_PX = 1400;

export const BREAKPOINT_MOBILE_MAX_PX = BREAKPOINT_TABLET_MIN_PX - 1;
export const BREAKPOINT_BELOW_DESKTOP_MAX_PX = BREAKPOINT_DESKTOP_MIN_PX - 1;

/** `useMatchMedia` / `matchMedia()` 용 (screen 접두사 없음) */
export const matchMediaQuery = {
  mobile: `(max-width: ${String(BREAKPOINT_MOBILE_MAX_PX)}px)`,
  desktop: `(min-width: ${String(BREAKPOINT_DESKTOP_MIN_PX)}px)`,
  belowDesktop: `(max-width: ${String(BREAKPOINT_BELOW_DESKTOP_MAX_PX)}px)`,
} as const;

/** Vanilla Extract `@media` 용 */
/** Next `Image` `sizes` — 데스크톱 breakpoint 미만 / 이상 */
export function belowDesktopImageSizes(below: string, fromDesktop: string): string {
  return `(max-width: ${String(BREAKPOINT_BELOW_DESKTOP_MAX_PX)}px) ${below}, ${fromDesktop}`;
}

export const screenMediaQuery = {
  mobileOnly: `screen and ${matchMediaQuery.mobile}`,
  tabletOnly: `screen and (min-width: ${String(BREAKPOINT_TABLET_MIN_PX)}px) and (max-width: ${String(BREAKPOINT_BELOW_DESKTOP_MAX_PX)}px)`,
  belowAppDesktop: `screen and ${matchMediaQuery.belowDesktop}`,
  tabletUp: `screen and (min-width: ${String(BREAKPOINT_TABLET_MIN_PX)}px)`,
  desktop: `screen and ${matchMediaQuery.desktop}`,
} as const;
