import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

/** `memberRow.css` `desktopGridCols`와 동기 */
const usersDesktopGridCols =
  'minmax(140px,1.25fr) minmax(200px,2fr) 120px minmax(220px,1fr)';

export const tableHeaderNote = style({
  textAlign: 'right',
});

const categoryGridColsTablet =
  '100px minmax(120px,1.5fr) 80px 80px minmax(180px,1fr)';
const categoryGridColsDesktop =
  '120px minmax(160px,1.5fr) 100px 100px minmax(200px,1fr)';

/** 카테고리 관리 — 태블릿부터 grid 헤더 */
export const categoryTableHeader = style({
  display: 'none',
  marginTop: 24,
  padding: '14px 20px',
  borderRadius: 16,
  backgroundColor: vars.color.white,
  boxSizing: 'border-box',
  border: `1px solid ${vars.color.line200}`,
  gridTemplateColumns: categoryGridColsTablet,
  gap: 16,
  alignItems: 'center',
  fontSize: 14,
  fontWeight: 700,
  color: vars.color.primary700,
  '@media': {
    [media.tablet]: {
      display: 'grid',
    },
    [media.desktop]: {
      marginTop: 32,
      padding: '18px 28px',
      gap: 20,
      fontSize: 16,
      lineHeight: '22px',
      borderRadius: 18,
      gridTemplateColumns: categoryGridColsDesktop,
    },
  },
});

/** 회원 관리 — 데스크톱만 grid 헤더 */
export const usersTableHeader = style({
  display: 'none',
  marginTop: 24,
  padding: '14px 20px',
  borderRadius: 16,
  backgroundColor: vars.color.white,
  boxSizing: 'border-box',
  border: `1px solid ${vars.color.line200}`,
  gridTemplateColumns: usersDesktopGridCols,
  gap: 16,
  alignItems: 'center',
  fontSize: 14,
  fontWeight: 700,
  color: vars.color.primary700,
  '@media': {
    [media.desktop]: {
      display: 'grid',
      marginTop: 32,
      padding: '18px 28px',
      gap: 20,
      fontSize: 16,
      lineHeight: '22px',
      borderRadius: 18,
    },
  },
});
