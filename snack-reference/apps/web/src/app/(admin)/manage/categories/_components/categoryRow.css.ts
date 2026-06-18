import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

const categoryGridColsTablet =
  '100px minmax(120px,1.5fr) 80px 80px minmax(180px,1fr)';
const categoryGridColsDesktop =
  '120px minmax(160px,1.5fr) 100px 100px minmax(200px,1fr)';

export const rowDesktop = style({
  display: 'none',
  padding: '18px 20px',
  borderBottom: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.background400,
  gridTemplateColumns: categoryGridColsTablet,
  gap: 16,
  alignItems: 'center',
  '@media': {
    [media.tablet]: {
      display: 'grid',
    },
    [media.desktop]: {
      padding: '24px 28px',
      gap: 22,
      minHeight: 72,
      gridTemplateColumns: categoryGridColsDesktop,
    },
  },
});

export const rowMobile = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  padding: '16px 0',
  borderBottom: `1px solid ${vars.color.primary200}`,
  '@media': {
    [media.tablet]: {
      display: 'none',
    },
  },
});

export const rowMobileTop = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: 12,
});

export const colMin = style({
  minWidth: 0,
});

export const typeBadge = style({
  fontSize: 13,
  fontWeight: 600,
  color: vars.color.primary600,
  '@media': {
    [media.desktop]: {
      fontSize: 15,
    },
  },
});

export const typeBadgeParent = style({
  color: vars.color.primaryOrange400,
});

export const nameCell = style({
  fontWeight: 700,
  fontSize: 15,
  color: vars.color.primary950,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  '@media': {
    [media.desktop]: {
      fontSize: 17,
      lineHeight: '26px',
    },
  },
});

export const nameCellChild = style({
  paddingLeft: 36,
  fontWeight: 600,
  color: vars.color.primary700,
  '@media': {
    [media.desktop]: {
      paddingLeft: 44,
    },
  },
});

export const countCell = style({
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.primary700,
  textAlign: 'center',
  '@media': {
    [media.desktop]: {
      fontSize: 16,
    },
  },
});

export const rowActions = style({
  display: 'flex',
  gap: 8,
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  '@media': {
    [media.desktop]: {
      gap: 10,
    },
  },
});

export const mobileMeta = style({
  display: 'flex',
  gap: 12,
  fontSize: 13,
  color: vars.color.primary600,
});
