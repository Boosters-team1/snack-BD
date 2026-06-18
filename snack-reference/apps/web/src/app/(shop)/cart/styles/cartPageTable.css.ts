import { style } from '@vanilla-extract/css';
import { cartDesktopTableBodyMinH } from '../cartPage.constants';
import { media, vars } from '@/styles/vars.css';
import { pretendard } from '@/styles/fonts';
import { mobileOnly, tabletOnly, belowAppDesktop } from '@/styles/mediaQueries';

const checkboxCheckSvg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 10' fill='none'%3E%3Cpath d='M1 5.5L4.5 9L11 1' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;

export const tableWrap = style({
  width: '100%',
  overflowX: 'auto',
  WebkitOverflowScrolling: 'touch',
  backgroundColor: vars.color.white,
  borderRadius: 10,
  border: `1px solid ${vars.color.primary200}`,
  boxSizing: 'border-box',
});

export const table = style({
  width: '100%',
  borderCollapse: 'collapse',
  fontFamily: pretendard,
  tableLayout: 'fixed',
});

const desktopColDivider = style({
  '@media': {
    [media.desktop]: { borderRight: `1px solid ${vars.color.primary200}` },
  },
});

export const colCheck = style({ width: 44, '@media': { [media.tablet]: { width: 56 } } });
export const colProduct = style({ width: 'auto' });
export const colQty = style({
  width: 100,
  '@media': { [media.tablet]: { width: 120 }, [media.desktop]: { width: 200 } },
});
export const colOrder = style({
  width: 96,
  '@media': { [media.tablet]: { width: 120 }, [media.desktop]: { width: 200 } },
});
export const colDelivery = style({
  width: 88,
  '@media': { [media.tablet]: { width: 110 }, [media.desktop]: { width: 200 } },
});

const thBase = style({
  padding: '12px 8px',
  textAlign: 'left',
  fontSize: 13,
  fontWeight: 600,
  color: vars.color.primary600,
  borderBottom: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.background500,
  whiteSpace: 'nowrap',
  '@media': { [media.tablet]: { padding: '16px 12px', fontSize: 14 } },
});

export const th = style([thBase, desktopColDivider]);
export const headCheckboxCell = style([thBase, { textAlign: 'center', paddingLeft: 0, paddingRight: 0 }]);
export const thCenter = style([thBase, desktopColDivider, { textAlign: 'center' }]);
export const thOrder = style([thBase, desktopColDivider, { textAlign: 'center' }]);
export const thDelivery = style([thBase, { textAlign: 'center' }]);

export const cartDesktopRowLast = style({});

export const rowCheckbox = style({
  appearance: 'none',
  WebkitAppearance: 'none',
  width: 18,
  height: 18,
  border: `1px solid ${vars.color.primary300}`,
  borderRadius: 4,
  backgroundColor: vars.color.white,
  cursor: 'pointer',
  outline: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '11px 9px',
  selectors: {
    '&:checked': {
      backgroundColor: vars.color.primaryOrange400,
      borderColor: vars.color.primaryOrange400,
      backgroundImage: checkboxCheckSvg,
    },
    '&:disabled': { opacity: 0.5, cursor: 'not-allowed' },
  },
  '@media': { [mobileOnly]: { width: 16, height: 16, backgroundSize: '9px 7px' } },
});

export const tableBody = style({
  '@media': {
    [mobileOnly]: { minHeight: 280 },
    [tabletOnly]: { minHeight: 320 },
    [media.desktop]: { minHeight: cartDesktopTableBodyMinH },
  },
});

export const cartThead = style({
  '@media': {
    [belowAppDesktop]: { display: 'none' },
  },
});
