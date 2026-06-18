import { style } from '@vanilla-extract/css';
import { belowAppDesktop } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

export const toolbar = style({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  boxSizing: 'border-box',
  /** 카테고리와 동일 좌우 인셋(모바일·태블릿 24 / 데스크톱 120) */
  paddingLeft: 24,
  paddingRight: 24,
  /** 데스크톱: 소분류 아래 24px */
  marginTop: 24,
  marginBottom: 24,
  '@media': {
    [belowAppDesktop]: {
      /** 카테고리(52px 행) 아래 16px 뒤 sort */
      marginTop: 16,
      marginBottom: 16,
    },
    [media.desktop]: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'flex-end',
      gap: '10px',
      width: '100%',
      flexShrink: 0,
      marginTop: 24,
      marginBottom: 24,
      paddingLeft: 120,
      paddingRight: 120,
    },
  },
});

export const sortSelect = style({
  padding: '10px 12px',
  borderRadius: vars.radius.sm,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  color: vars.color.primary950,
  fontSize: 14,
  minWidth: 160,
  cursor: 'pointer',
});
