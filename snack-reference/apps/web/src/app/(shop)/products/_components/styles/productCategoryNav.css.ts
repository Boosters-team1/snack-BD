import { style } from '@vanilla-extract/css';
import { belowAppDesktop } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

/** 행 하단 전체 구분선 */
const categoryDividerWidth = 1;
/** 선택 탭 표시 — 구분선 두께의 2배, 구분선 바로 위 */
const categoryActiveIndicatorWidth = categoryDividerWidth * 2;

export const categoryBlock = style({
  marginBottom: 0,
  boxSizing: 'border-box',
  /** 모바일·태블릿: 좌우 24px 다음에 탭 시작 */
  paddingLeft: 24,
  paddingRight: 24,
  minHeight: 102,
  '@media': {
    [belowAppDesktop]: {
      minHeight: 0,
    },
    [media.desktop]: {
      minHeight: 136,
      marginBottom: 0,
      flexShrink: 0,
      /** 데스크톱: 좌우 120px */
      paddingLeft: 120,
      paddingRight: 120,
    },
  },
});

export const categoryRowTop = style({
  display: 'flex',
  flexWrap: 'nowrap',
  alignItems: 'stretch',
  gap: 4,
  overflowX: 'auto',
  minHeight: 46,
  paddingBottom: 0,
  borderBottom: `${String(categoryDividerWidth)}px solid ${vars.color.primary200}`,
  scrollbarWidth: 'thin',
  '@media': {
    [belowAppDesktop]: {
      boxSizing: 'border-box',
      minHeight: 52,
      height: 52,
    },
    [media.desktop]: {
      width: '100%',
      height: '64px',
      minHeight: '64px',
      boxSizing: 'border-box',
    },
  },
});

export const categoryRowSub = style({
  display: 'flex',
  flexWrap: 'nowrap',
  alignItems: 'stretch',
  gap: 4,
  overflowX: 'auto',
  marginTop: 8,
  minHeight: 46,
  paddingBottom: 0,
  scrollbarWidth: 'thin',
  selectors: {
    '&[data-empty]': {
      minHeight: 0,
      height: 0,
      marginTop: 0,
      padding: 0,
      overflow: 'hidden',
      border: 'none',
    },
  },
  '@media': {
    [belowAppDesktop]: {
      boxSizing: 'border-box',
      minHeight: 52,
      height: 52,
      marginTop: 0,
      paddingBottom: 0,
    },
    [media.desktop]: {
      selectors: {
        '&[data-empty]': {
          minHeight: 0,
          height: 0,
          marginTop: 0,
          padding: 0,
          overflow: 'hidden',
          border: 'none',
          width: 'auto',
          maxWidth: 'none',
          marginLeft: 0,
          marginRight: 0,
        },
      },
      width: '100%',
      height: '64px',
      minHeight: '64px',
      marginTop: 8,
      boxSizing: 'border-box',
    },
  },
});

/** 소분류 행이 있을 때만 — 대분류와 동일한 하단 구분선 */
export const categoryRowSubDivider = style({
  borderBottom: `${String(categoryDividerWidth)}px solid ${vars.color.primary200}`,
});

export const categoryTab = style({
  flex: '0 0 auto',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0 12px',
  border: 'none',
  background: 'transparent',
  color: vars.color.primary500,
  fontSize: 14,
  fontWeight: 600,
  lineHeight: '17px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  borderBottom: `${String(categoryActiveIndicatorWidth)}px solid transparent`,
  marginBottom: 0,
  textDecoration: 'none',
  ':hover': {
    color: vars.color.primary700,
  },
  '@media': {
    [media.desktop]: {
      padding: '0 16px',
    },
  },
});

export const categoryTabActive = style({
  color: vars.color.accent,
  borderBottom: `${String(categoryActiveIndicatorWidth)}px solid ${vars.color.accent}`,
});
