import { createGlobalTheme } from '@vanilla-extract/css';
import { screenMediaQuery } from './breakpoints';

export const vars = createGlobalTheme(':root', {
  color: {
    primary950: '#222222',
    primary900: '#2e2e2e',
    primary700: '#555555',
    primary600: '#696969',
    primary500: '#878787',
    primary400: '#9e9e9e',
    primary300: '#b3b3b3',
    primary200: '#d1d1d1',
    primary100: '#e5e5e5',
    /** Figma Line-Line-200 — 목록·카드 구분선 */
    line200: '#E6E6E6',
    white: '#ffffff',
    black: '#000000',
    error500: '#f31d1d',
    pageBg: '#FBF8F4',
    accent: '#f4511e',
    /** Background 400 — 전역 본문·레이아웃 크림 (Figma Background-400) */
    background400: '#FBF8F4',
    /** Primary orange 300 */
    primaryOrange300: '#FCC49C',
    /** Primary orange 400 */
    primaryOrange400: '#F97B22',
    /** Background 500 (cream) */
    background500: '#FDF0DF',
    /** Secondary illustration 02 */
    secondaryIllustration02: '#FEE8B0',
    /** Secondary illustration 06 (Figma) — 상품 등록 FAB 등 */
    secondaryIllustration06: '#64D396',
    /** Gray 300 */
    gray300: '#C4C4C4',
  },
  shadow: {
    header: '0px 4px 6px 0px rgba(0,0,0,0.02)',
    card: '0px 0px 40px 0px rgba(0,0,0,0.1)',
    cardStrong: '0px 0px 40px 0px rgba(0,0,0,0.10)',
  },
  radius: {
    sm: '2px',
    full: '100px',
  },
  zIndex: {
    header: '200',
    sideMenu: '10002',
    toast: '105',
  },
});

export const media = {
  tablet: screenMediaQuery.tabletUp,
  desktop: screenMediaQuery.desktop,
} as const;
