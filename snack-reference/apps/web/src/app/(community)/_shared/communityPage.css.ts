import { style } from '@vanilla-extract/css';
import { listPage } from '@/styles/listPage.css';
import { media } from '@/styles/vars.css';

/** 스크롤은 가능하나 스크롤바는 표시하지 않음 */
export const communityScrollHidden = style({
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
  selectors: {
    '&::-webkit-scrollbar': {
      display: 'none',
      width: 0,
      height: 0,
    },
  },
});

/** listPage 패딩 + 부모(innerCommunity) 고정 높이 안에서 flex 스크롤 */
export const communityPage = style([
  listPage,
  {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    minHeight: 0,
    height: '100%',
    maxHeight: '100%',
    overflow: 'hidden',
    width: '100%',
    maxWidth: '100%',
    boxSizing: 'border-box',
    '@media': {
      [media.desktop]: {
        minHeight: 0,
        height: '100%',
        maxHeight: '100%',
      },
    },
  },
]);

export const communityPageHeader = style({
  flexShrink: 0,
});

export const communityPageBody = style([
  communityScrollHidden,
  {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    overflowX: 'hidden',
    WebkitOverflowScrolling: 'touch',
  },
]);
