import { style } from '@vanilla-extract/css';

import { tabletOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';



/** 모바일: 2열 + 하단 전체폭 / 태블릿: 3열 가로 / 데스크톱: 3열(기존) */
export const budgetGrid = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 10,
  marginBottom: 24,
  '@media': {
    [tabletOnly]: {
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      gap: 12,
      marginBottom: 28,
    },
    [media.desktop]: {
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      gap: 20,
      marginBottom: 32,
    },
  },
});

/** 모바일에서만 두 번째 줄 전체 너비 */
export const budgetCardYear = style({
  gridColumn: '1 / -1',
  '@media': {
    [media.tablet]: {
      gridColumn: 'auto',
    },
  },
});

export const budgetCard = style({
  boxSizing: 'border-box',
  padding: '16px 14px',
  borderRadius: 14,
  backgroundColor: vars.color.white,
  border: `1px solid ${vars.color.primary100}`,
  boxShadow: vars.shadow.header,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  minHeight: 108,
  minWidth: 0,
  '@media': {
    [tabletOnly]: {
      padding: '14px 12px',
      borderRadius: 14,
      minHeight: 0,
      gap: 6,
    },
    [media.desktop]: {
      padding: '24px 22px',
      borderRadius: 16,
      minHeight: 140,
      gap: 10,
    },
  },
});

export const budgetCardTitle = style({
  margin: 0,
  fontSize: 13,
  fontWeight: 700,
  lineHeight: '18px',
  color: vars.color.primary950,
  '@media': {
    [tabletOnly]: {
      fontSize: 13,
      lineHeight: '18px',
    },
    [media.desktop]: { fontSize: 16, lineHeight: '24px' },
  },
});

export const budgetCardSub = style({
  margin: 0,
  fontSize: 11,
  fontWeight: 400,
  lineHeight: '16px',
  color: vars.color.primary500,
  '@media': {
    [tabletOnly]: {
      fontSize: 11,
      lineHeight: '15px',
    },
    [media.desktop]: { fontSize: 14, lineHeight: '20px' },
  },
});

export const budgetCardValue = style({
  margin: 0,
  marginTop: 'auto',
  fontSize: 18,
  fontWeight: 800,
  lineHeight: '24px',
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  '@media': {
    [tabletOnly]: {
      fontSize: 18,
      lineHeight: '24px',
    },
    [media.desktop]: { fontSize: 26, lineHeight: '34px' },
  },
});

export {listPage as page, listPageTitle as pageTitle, listSortSelect as sortSelect, listToolbarCompact as toolbar} from '@/styles/listPage.css';